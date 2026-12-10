"use server";

import { z } from "zod";
import { Resend } from "resend";
import {
  DEFAULT_LOCALE,
  getDictionary,
  isSupportedLocale,
  type Dictionary,
} from "@/dictionaries";
import { createSupabasePublicClient } from "@/lib/supabase/server";
import { SITE_CONFIG } from "@/lib/data/defaults";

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

function buildSchema(v: Dictionary["booking"]["validation"]) {
  return z.object({
    clientName: z.string().trim().min(2, v.nameMin).max(120),
    clientEmail: z.string().trim().email(v.emailInvalid).max(160),
    clientPhone: z.string().trim().min(6, v.phoneMin).max(40),
    eventType: z.string().trim().min(2, v.eventTypeMin).max(80),
    eventDate: z.string().trim().max(30).optional().default(""),
    location: z.string().trim().min(2, v.locationMin).max(160),
    showFormat: z.string().trim().min(2, v.showFormatMin).max(120),
    message: z.string().trim().min(10, v.messageMin).max(2000),
    website: z.string().optional().default(""),
  });
}

function buildWhatsAppSummaryUrl(
  whatsappNumber: string,
  summary: Dictionary["booking"]["whatsappSummary"],
  data: {
    clientName: string;
    eventType: string;
    showFormat: string;
    eventDate?: string;
    location: string;
    message: string;
  }
): string {
  const lines = [
    summary.intro,
    `• ${summary.name}: ${data.clientName}`,
    `• ${summary.eventType}: ${data.eventType}`,
    `• ${summary.showFormat}: ${data.showFormat}`,
    data.eventDate ? `• ${summary.eventDate}: ${data.eventDate}` : null,
    `• ${summary.location}: ${data.location}`,
    `• ${summary.message}: ${data.message}`,
  ].filter(Boolean);

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export async function submitBookingInquiry(
  _prevState: BookingActionState,
  formData: FormData
): Promise<BookingActionState> {
  const rawLocale = String(formData.get("locale") ?? DEFAULT_LOCALE);
  const locale = isSupportedLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const v = dict.booking.validation;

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

  if (raw.website.trim().length > 0) {
    return {
      status: "success",
      message: v.honeypotSuccess,
    };
  }

  const parsed = buildSchema(v).safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: v.formError,
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const data = parsed.data;
  const whatsappUrl = buildWhatsAppSummaryUrl(
    SITE_CONFIG.whatsappNumber,
    dict.booking.whatsappSummary,
    data
  );

  let savedToDb = false;
  let emailSent = false;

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
        console.error("Supabase inquiry insert error:", error.message);
      }
    } catch (err) {
      console.error("Supabase inquiry exception:", err);
    }
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey);
      const fromEmail =
        process.env.BOOKING_FROM_EMAIL ||
        `${dict.defaults.profile.artistName} <onboarding@resend.dev>`;
      const toEmail = process.env.BOOKING_TO_EMAIL || SITE_CONFIG.email;
      const tpl = dict.booking.emailTemplate;

      const { error } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: data.clientEmail,
        subject: `${tpl.subjectPrefix} ${data.eventType} — ${data.clientName}`,
        html: `
          <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; color: #1c1917;">
            <h2 style="color: #8C2332; margin-bottom: 4px;">${escapeHtml(tpl.heading)}</h2>
            <p style="color: #57534e; margin-top: 0;">${escapeHtml(tpl.subheading)}</p>
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <tr><td style="padding: 8px 0; font-weight: 600; width: 150px;">${escapeHtml(tpl.labels.name)}</td><td>${escapeHtml(data.clientName)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(tpl.labels.email)}</td><td>${escapeHtml(data.clientEmail)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(tpl.labels.phone)}</td><td>${escapeHtml(data.clientPhone)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(tpl.labels.eventType)}</td><td>${escapeHtml(data.eventType)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(tpl.labels.showFormat)}</td><td>${escapeHtml(data.showFormat)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(tpl.labels.eventDate)}</td><td>${escapeHtml(data.eventDate || tpl.dateTbd)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(tpl.labels.location)}</td><td>${escapeHtml(data.location)}</td></tr>
            </table>
            <div style="background: #faf2ea; border-left: 4px solid #E06D2B; padding: 14px 16px; border-radius: 6px;">
              <strong>${escapeHtml(tpl.labels.message)}</strong>
              <p style="white-space: pre-wrap; margin: 8px 0 0;">${escapeHtml(data.message)}</p>
            </div>
          </div>
        `,
      });

      if (!error) {
        emailSent = true;
      } else {
        console.error("Resend email error:", error.message);
      }
    } catch (err) {
      console.error("Resend exception:", err);
    }
  }

  return {
    status: "success",
    message: savedToDb || emailSent ? v.savedSuccess : v.fallbackSuccess,
    whatsappUrl,
    savedToDb,
    emailSent,
  };
}
