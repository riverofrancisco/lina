"use client";

import { useActionState } from "react";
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
  defaultFormat?: string;
}

const initialState: BookingActionState = {
  status: "idle",
};

export function BookingForm({
  dict,
  locale,
  defaultFormat,
}: BookingFormProps) {
  const [state, formAction, isPending] = useActionState(
    submitBookingInquiry,
    initialState
  );

  const matchedDefaultFormat =
    defaultFormat && defaultFormat.trim().length > 0
      ? defaultFormat
      : dict.showFormats[0];

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-base-content/10 bg-base-200 p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-success/20 text-success">
          <IconCheck size={24} />
        </div>
        <h3 className="font-display text-2xl font-medium text-accent">
          {dict.successTitle}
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
        className="hidden"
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
            required
            placeholder={dict.fields.namePlaceholder}
            className="input input-bordered w-full bg-base-100"
          />
          {state.fieldErrors?.clientName && (
            <span className="mt-1 text-xs text-error">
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
            required
            placeholder={dict.fields.phonePlaceholder}
            className="input input-bordered w-full bg-base-100"
          />
          {state.fieldErrors?.clientPhone && (
            <span className="mt-1 text-xs text-error">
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
            required
            placeholder={dict.fields.emailPlaceholder}
            className="input input-bordered w-full bg-base-100"
          />
          {state.fieldErrors?.clientEmail && (
            <span className="mt-1 text-xs text-error">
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
            className="input input-bordered w-full bg-base-100"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="form-control w-full">
          <span className="mb-1.5 block text-xs text-base-content/65">
            {dict.fields.eventTypeLabel}
          </span>
          <select
            name="eventType"
            defaultValue={dict.eventTypes[0]}
            className="select select-bordered w-full bg-base-100"
          >
            {dict.eventTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="form-control w-full">
          <span className="mb-1.5 block text-xs text-base-content/65">
            {dict.fields.showFormatLabel}
          </span>
          <select
            name="showFormat"
            defaultValue={matchedDefaultFormat}
            className="select select-bordered w-full bg-base-100"
          >
            {!dict.showFormats.includes(matchedDefaultFormat) && (
              <option value={matchedDefaultFormat}>
                {matchedDefaultFormat}
              </option>
            )}
            {dict.showFormats.map((fmt) => (
              <option key={fmt} value={fmt}>
                {fmt}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="form-control w-full">
        <span className="mb-1.5 block text-xs text-base-content/65">
          {dict.fields.locationLabel}
        </span>
        <input
          type="text"
          name="location"
          required
          placeholder={dict.fields.locationPlaceholder}
          className="input input-bordered w-full bg-base-100"
        />
        {state.fieldErrors?.location && (
          <span className="mt-1 text-xs text-error">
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
          required
          rows={3}
          placeholder={dict.fields.messagePlaceholder}
          className="textarea textarea-bordered w-full bg-base-100"
        />
        {state.fieldErrors?.message && (
          <span className="mt-1 text-xs text-error">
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
