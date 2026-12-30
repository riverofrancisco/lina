"use server";

import { z } from "zod";
import {
  DEFAULT_LOCALE,
  getDictionary,
  isSupportedLocale,
  type Dictionary,
} from "@/dictionaries";
import { createSupabasePublicClient } from "@/lib/supabase/server";
import { getSiteProfile } from "@/lib/data/queries";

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

function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function getFormString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function isValidIsoDate(value: string): boolean {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function buildSchema(v: Dictionary["booking"]["validation"]) {
  return z.object({
    clientName: z.string().trim().min(2, v.nameMin).max(120),
    clientEmail: z.string().trim().email(v.emailInvalid).max(160),
    clientPhone: z.string().trim().min(6, v.phoneMin).max(40),
    eventType: z.string().trim().min(2, v.eventTypeMin).max(80),
    eventDate: z
      .string()
      .trim()
      .max(30)
      .refine((val) => val === "" || isValidIsoDate(val), v.dateInvalid)
      .optional()
      .default(""),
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
  const rawLocale = getFormString(formData, "locale") || DEFAULT_LOCALE;
  const locale = isSupportedLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const v = dict.booking.validation;

  const raw = {
    clientName: getFormString(formData, "clientName"),
    clientEmail: getFormString(formData, "clientEmail"),
    clientPhone: getFormString(formData, "clientPhone"),
    eventType: getFormString(formData, "eventType"),
    eventDate: getFormString(formData, "eventDate"),
    location: getFormString(formData, "location"),
    showFormat: getFormString(formData, "showFormat"),
    message: getFormString(formData, "message"),
    website: getFormString(formData, "website"),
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
  const profile = await getSiteProfile(locale);
  const whatsappUrl = buildWhatsAppSummaryUrl(
    profile.whatsappNumber,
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
      const fromEmail =
        process.env.BOOKING_FROM_EMAIL ||
        `${sanitizeHeaderText(profile.artistName)} <onboarding@resend.dev>`;
      const toEmail = process.env.BOOKING_TO_EMAIL || profile.email;
      const tpl = dict.booking.emailTemplate;

      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: data.clientEmail,
          subject: sanitizeHeaderText(
            `${tpl.subjectPrefix} ${data.eventType} — ${data.clientName}`
          ),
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
        }),
      });

      if (response.ok) {
        emailSent = true;
      } else {
        const errorText = await response.text().catch(() => "");
        console.error("Resend email error:", response.status, errorText);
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
