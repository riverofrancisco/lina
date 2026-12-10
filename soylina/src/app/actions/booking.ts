"use server";

import { z } from "zod";
import { Resend } from "resend";
import { createSupabasePublicClient } from "@/lib/supabase/server";
import { DEFAULT_SITE_PROFILE } from "@/lib/data/defaults";

const bookingSchema = z.object({
  clientName: z
    .string()
    .trim()
    .min(2, "Ingresá tu nombre (mínimo 2 caracteres).")
    .max(120),
  clientEmail: z
    .string()
    .trim()
    .email("Ingresá un email válido.")
    .max(160),
  clientPhone: z
    .string()
    .trim()
    .min(6, "Ingresá un teléfono o WhatsApp válido.")
    .max(40),
  eventType: z.string().trim().min(2, "Elegí el tipo de evento.").max(80),
  eventDate: z.string().trim().max(30).optional().default(""),
  location: z
    .string()
    .trim()
    .min(2, "Indicá la zona o lugar del evento.")
    .max(160),
  showFormat: z.string().trim().min(2, "Elegí un formato de show.").max(120),
  message: z
    .string()
    .trim()
    .min(10, "Contanos un poco más sobre el evento (mínimo 10 caracteres).")
    .max(2000),
  website: z.string().optional().default(""), // Honeypot anti-spam
});

export interface BookingActionState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  whatsappUrl?: string;
  savedToDb?: boolean;
  emailSent?: boolean;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildWhatsAppSummaryUrl(
  whatsappNumber: string,
  data: z.infer<typeof bookingSchema>
): string {
  const lines = [
    `Hola Lina! Te envío una consulta desde tu web:`,
    `• Nombre: ${data.clientName}`,
    `• Tipo de evento: ${data.eventType}`,
    `• Formato: ${data.showFormat}`,
    data.eventDate ? `• Fecha tentativa: ${data.eventDate}` : null,
    `• Zona / Lugar: ${data.location}`,
    `• Detalle: ${data.message}`,
  ].filter(Boolean);

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export async function submitBookingInquiry(
  _prevState: BookingActionState,
  formData: FormData
): Promise<BookingActionState> {
  const raw = {
    clientName: String(formData.get("clientName") ?? ""),
    clientEmail: String(formData.get("clientEmail") ?? ""),
    clientPhone: String(formData.get("clientPhone") ?? ""),
    eventType: String(formData.get("eventType") ?? ""),
    eventDate: String(formData.get("eventDate") ?? ""),
    location: String(formData.get("location") ?? ""),
    showFormat: String(formData.get("showFormat") ?? ""),
    message: String(formData.get("message") ?? ""),
    website: String(formData.get("website") ?? ""),
  };

  // Honeypot: si un bot completa este campo oculto, simulamos éxito sin procesar
  if (raw.website.trim().length > 0) {
    return {
      status: "success",
      message: "¡Gracias! Recibimos tu consulta.",
    };
  }

  const parsed = bookingSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Revisá los campos marcados antes de enviar.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const data = parsed.data;
  const whatsappUrl = buildWhatsAppSummaryUrl(
    DEFAULT_SITE_PROFILE.whatsappNumber,
    data
  );

  let savedToDb = false;
  let emailSent = false;

  // 1. Guardar lead en Supabase (si está configurado)
  const supabase = createSupabasePublicClient();
  if (supabase) {
    try {
      const { error } = await supabase.from("inquiries").insert({
        client_name: data.clientName,
        client_email: data.clientEmail,
        client_phone: data.clientPhone,
        event_type: data.eventType,
        event_date: data.eventDate || null,
        location: data.location,
        show_format: data.showFormat,
        message: data.message,
      });

      if (!error) {
        savedToDb = true;
      } else {
        console.error("Error guardando consulta en Supabase:", error.message);
      }
    } catch (err) {
      console.error("Excepción guardando consulta en Supabase:", err);
    }
  }

  // 2. Enviar notificación por email con Resend (si está configurado)
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey);
      const fromEmail =
        process.env.BOOKING_FROM_EMAIL ||
        "Web Lina Rivero <onboarding@resend.dev>";
      const toEmail =
        process.env.BOOKING_TO_EMAIL || DEFAULT_SITE_PROFILE.email;

      const { error } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: data.clientEmail,
        subject: `Nueva consulta de show: ${data.eventType} — ${data.clientName}`,
        html: `
          <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; color: #1c1917;">
            <h2 style="color: #8C2332; margin-bottom: 4px;">Nueva consulta de contratación</h2>
            <p style="color: #57534e; margin-top: 0;">Recibida desde linarivero.com.ar</p>
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <tr><td style="padding: 8px 0; font-weight: 600; width: 150px;">Nombre:</td><td>${escapeHtml(data.clientName)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">Email:</td><td>${escapeHtml(data.clientEmail)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">Teléfono / WA:</td><td>${escapeHtml(data.clientPhone)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">Tipo de evento:</td><td>${escapeHtml(data.eventType)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">Formato:</td><td>${escapeHtml(data.showFormat)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">Fecha tentativa:</td><td>${escapeHtml(data.eventDate || "A definir")}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">Zona / Lugar:</td><td>${escapeHtml(data.location)}</td></tr>
            </table>
            <div style="background: #faf2ea; border-left: 4px solid #E06D2B; padding: 14px 16px; border-radius: 6px;">
              <strong>Mensaje:</strong>
              <p style="white-space: pre-wrap; margin: 8px 0 0;">${escapeHtml(data.message)}</p>
            </div>
          </div>
        `,
      });

      if (!error) {
        emailSent = true;
      } else {
        console.error("Error enviando email con Resend:", error.message);
      }
    } catch (err) {
      console.error("Excepción enviando email con Resend:", err);
    }
  }

  return {
    status: "success",
    message:
      savedToDb || emailSent
        ? "¡Consulta recibida! Lina te responderá a la brevedad. Si preferís respuesta inmediata, también podés enviarla directo por WhatsApp."
        : "Preparamos el resumen de tu consulta. Hacé clic en el botón de WhatsApp para enviársela directamente a Lina.",
    whatsappUrl,
    savedToDb,
    emailSent,
  };
}
