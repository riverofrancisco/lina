"use client";

import { useActionState, useEffect, useState } from "react";
import {
  IconBrandWhatsapp,
  IconCheck,
  IconAlertCircle,
} from "@tabler/icons-react";
import type { Dictionary, Locale } from "@/dictionaries";
import {
  submitBookingInquiry,
  type BookingActionState,
} from "@/app/actions/booking";

interface BookingFormProps {
  dict: Dictionary["booking"]["form"];
  locale: Locale;
  defaultEventType?: string;
  defaultFormat?: string;
}

const initialState: BookingActionState = {
  status: "idle",
};

export function BookingForm({
  dict,
  locale,
  defaultEventType,
  defaultFormat,
}: BookingFormProps) {
  const [state, formAction, isPending] = useActionState(
    submitBookingInquiry,
    initialState
  );

  const sanitizedDefaultEventType =
    defaultEventType && defaultEventType.trim().length > 0
      ? defaultEventType.trim().slice(0, 80)
      : dict.eventTypes[0];

  const sanitizedDefaultFormat =
    defaultFormat && defaultFormat.trim().length > 0
      ? defaultFormat.trim().slice(0, 80)
      : dict.showFormats[0];

  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [minDate, setMinDate] = useState<string | undefined>(undefined);
  const [eventType, setEventType] = useState(sanitizedDefaultEventType);
  const [showFormat, setShowFormat] = useState(sanitizedDefaultFormat);
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    setMinDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  if (state.status === "success") {
    const needsManualFallback =
      Boolean(state.whatsappUrl) && !state.savedToDb && !state.emailSent;

    return (
      <div className="rounded-2xl border border-base-content/10 bg-base-200 p-8 text-center">
        <div
          className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full ${
            needsManualFallback
              ? "bg-warning/15 text-warning"
              : "bg-emerald-500/15 text-emerald-400"
          }`}
        >
          {needsManualFallback ? (
            <IconAlertCircle size={24} />
          ) : (
            <IconCheck size={24} />
          )}
        </div>
        <h3 className="font-display text-2xl font-medium text-accent">
          {needsManualFallback ? dict.fallbackTitle : dict.successTitle}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-base-content/75">
          {state.message}
        </p>

        {state.whatsappUrl && (
          <div className="mt-6">
            <a
              href={state.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <IconBrandWhatsapp size={19} />
              {dict.successWhatsappCta}
            </a>
          </div>
        )}
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="space-y-4 rounded-2xl border border-base-content/10 bg-base-200/70 p-6 sm:p-8"
      noValidate
    >
      <input type="hidden" name="locale" value={locale} />

      {state.status === "error" && state.message && (
        <div role="alert" className="alert alert-error text-sm">
          <IconAlertCircle size={18} />
          <span>{state.message}</span>
        </div>
      )}

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="sr-only"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="form-control w-full">
          <span className="mb-1.5 block text-xs text-base-content/65">
            {dict.fields.nameLabel}
          </span>
          <input
            type="text"
            name="clientName"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            required
            autoComplete="name"
            aria-invalid={Boolean(state.fieldErrors?.clientName)}
            aria-describedby={
              state.fieldErrors?.clientName ? "err-clientName" : undefined
            }
            placeholder={dict.fields.namePlaceholder}
            className="input input-bordered w-full bg-base-100"
          />
          {state.fieldErrors?.clientName && (
            <span id="err-clientName" className="mt-1 text-xs text-red-300">
              {state.fieldErrors.clientName[0]}
            </span>
          )}
        </label>

        <label className="form-control w-full">
          <span className="mb-1.5 block text-xs text-base-content/65">
            {dict.fields.phoneLabel}
          </span>
          <input
            type="tel"
            name="clientPhone"
            value={clientPhone}
            onChange={(e) => setClientPhone(e.target.value)}
            required
            autoComplete="tel"
            aria-invalid={Boolean(state.fieldErrors?.clientPhone)}
            aria-describedby={
              state.fieldErrors?.clientPhone ? "err-clientPhone" : undefined
            }
            placeholder={dict.fields.phonePlaceholder}
            className="input input-bordered w-full bg-base-100"
          />
          {state.fieldErrors?.clientPhone && (
            <span id="err-clientPhone" className="mt-1 text-xs text-red-300">
              {state.fieldErrors.clientPhone[0]}
            </span>
          )}
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="form-control w-full">
          <span className="mb-1.5 block text-xs text-base-content/65">
            {dict.fields.emailLabel}
          </span>
          <input
            type="email"
            name="clientEmail"
            value={clientEmail}
            onChange={(e) => setClientEmail(e.target.value)}
            required
            autoComplete="email"
            aria-invalid={Boolean(state.fieldErrors?.clientEmail)}
            aria-describedby={
              state.fieldErrors?.clientEmail ? "err-clientEmail" : undefined
            }
            placeholder={dict.fields.emailPlaceholder}
            className="input input-bordered w-full bg-base-100"
          />
          {state.fieldErrors?.clientEmail && (
            <span id="err-clientEmail" className="mt-1 text-xs text-red-300">
              {state.fieldErrors.clientEmail[0]}
            </span>
          )}
        </label>

        <label className="form-control w-full">
          <span className="mb-1.5 block text-xs text-base-content/65">
            {dict.fields.dateLabel}
          </span>
          <input
            type="date"
            name="eventDate"
            value={eventDate}
            min={minDate}
            onChange={(e) => setEventDate(e.target.value)}
            aria-invalid={Boolean(state.fieldErrors?.eventDate)}
            aria-describedby={
              state.fieldErrors?.eventDate ? "err-eventDate" : undefined
            }
            className="input input-bordered w-full bg-base-100"
          />
          {state.fieldErrors?.eventDate && (
            <span id="err-eventDate" className="mt-1 text-xs text-red-300">
              {state.fieldErrors.eventDate[0]}
            </span>
          )}
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="form-control w-full">
          <span className="mb-1.5 block text-xs text-base-content/65">
            {dict.fields.eventTypeLabel}
          </span>
          <select
            name="eventType"
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            aria-invalid={Boolean(state.fieldErrors?.eventType)}
            aria-describedby={
              state.fieldErrors?.eventType ? "err-eventType" : undefined
            }
            className="select select-bordered w-full bg-base-100"
          >
            {!dict.eventTypes.includes(sanitizedDefaultEventType) && (
              <option value={sanitizedDefaultEventType}>
                {sanitizedDefaultEventType}
              </option>
            )}
            {dict.eventTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {state.fieldErrors?.eventType && (
            <span id="err-eventType" className="mt-1 text-xs text-red-300">
              {state.fieldErrors.eventType[0]}
            </span>
          )}
        </label>

        <label className="form-control w-full">
          <span className="mb-1.5 block text-xs text-base-content/65">
            {dict.fields.showFormatLabel}
          </span>
          <select
            name="showFormat"
            value={showFormat}
            onChange={(e) => setShowFormat(e.target.value)}
            aria-invalid={Boolean(state.fieldErrors?.showFormat)}
            aria-describedby={
              state.fieldErrors?.showFormat ? "err-showFormat" : undefined
            }
            className="select select-bordered w-full bg-base-100"
          >
            {!dict.showFormats.includes(sanitizedDefaultFormat) && (
              <option value={sanitizedDefaultFormat}>
                {sanitizedDefaultFormat}
              </option>
            )}
            {dict.showFormats.map((fmt) => (
              <option key={fmt} value={fmt}>
                {fmt}
              </option>
            ))}
          </select>
          {state.fieldErrors?.showFormat && (
            <span id="err-showFormat" className="mt-1 text-xs text-red-300">
              {state.fieldErrors.showFormat[0]}
            </span>
          )}
        </label>
      </div>

      <label className="form-control w-full">
        <span className="mb-1.5 block text-xs text-base-content/65">
          {dict.fields.locationLabel}
        </span>
        <input
          type="text"
          name="location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
          aria-invalid={Boolean(state.fieldErrors?.location)}
          aria-describedby={
            state.fieldErrors?.location ? "err-location" : undefined
          }
          placeholder={dict.fields.locationPlaceholder}
          className="input input-bordered w-full bg-base-100"
        />
        {state.fieldErrors?.location && (
          <span id="err-location" className="mt-1 text-xs text-red-300">
            {state.fieldErrors.location[0]}
          </span>
        )}
      </label>

      <label className="form-control w-full">
        <span className="mb-1.5 block text-xs text-base-content/65">
          {dict.fields.messageLabel}
        </span>
        <textarea
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={3}
          aria-invalid={Boolean(state.fieldErrors?.message)}
          aria-describedby={
            state.fieldErrors?.message ? "err-message" : undefined
          }
          placeholder={dict.fields.messagePlaceholder}
          className="textarea textarea-bordered w-full bg-base-100"
        />
        {state.fieldErrors?.message && (
          <span id="err-message" className="mt-1 text-xs text-red-300">
            {state.fieldErrors.message[0]}
          </span>
        )}
      </label>

      <button
        type="submit"
        disabled={isPending}
        className="btn btn-primary btn-block mt-2 font-medium"
      >
        {isPending ? (
          <>
            <span className="loading loading-spinner loading-sm" />
            {dict.submitting}
          </>
        ) : (
          dict.submit
        )}
      </button>
    </form>
  );
}
