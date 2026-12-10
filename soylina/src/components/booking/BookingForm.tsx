"use client";

import { useActionState } from "react";
import {
  IconBrandWhatsapp,
  IconCheck,
  IconAlertCircle,
} from "@tabler/icons-react";
import {
  submitBookingInquiry,
  type BookingActionState,
} from "@/app/actions/booking";

interface BookingFormProps {
  defaultFormat?: string;
}

const EVENT_TYPES = [
  "Casamiento",
  "Evento Social / Privado",
  "Restaurante / Hotel / Cena Show",
  "Corporativo / Marca",
  "Festival / Escenario",
  "Otro",
];

const SHOW_FORMATS = [
  "Casamientos y Sociales",
  "Restaurantes y Corporativos",
  "Show en Vivo o Banda",
  "Piano y Voz (Acústico)",
  "Banda completa (Que Nos Queda)",
  "A definir",
];

const initialState: BookingActionState = {
  status: "idle",
};

export function BookingForm({ defaultFormat }: BookingFormProps) {
  const [state, formAction, isPending] = useActionState(
    submitBookingInquiry,
    initialState
  );

  const matchedDefaultFormat =
    defaultFormat && defaultFormat.trim().length > 0
      ? defaultFormat
      : SHOW_FORMATS[0];

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-base-content/10 bg-base-200 p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-success/20 text-success">
          <IconCheck size={24} />
        </div>
        <h3 className="font-display text-2xl font-medium text-accent">
          Consulta enviada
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
              Enviar también por WhatsApp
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
            Nombre *
          </span>
          <input
            type="text"
            name="clientName"
            required
            placeholder="Tu nombre"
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
            WhatsApp / Teléfono *
          </span>
          <input
            type="tel"
            name="clientPhone"
            required
            placeholder="+54 9 11 ..."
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
            Email *
          </span>
          <input
            type="email"
            name="clientEmail"
            required
            placeholder="tu@email.com"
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
            Fecha tentativa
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
            Tipo de evento *
          </span>
          <select
            name="eventType"
            defaultValue={EVENT_TYPES[0]}
            className="select select-bordered w-full bg-base-100"
          >
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="form-control w-full">
          <span className="mb-1.5 block text-xs text-base-content/65">
            Formato *
          </span>
          <select
            name="showFormat"
            defaultValue={matchedDefaultFormat}
            className="select select-bordered w-full bg-base-100"
          >
            {!SHOW_FORMATS.includes(matchedDefaultFormat) && (
              <option value={matchedDefaultFormat}>
                {matchedDefaultFormat}
              </option>
            )}
            {SHOW_FORMATS.map((fmt) => (
              <option key={fmt} value={fmt}>
                {fmt}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="form-control w-full">
        <span className="mb-1.5 block text-xs text-base-content/65">
          Zona / Lugar *
        </span>
        <input
          type="text"
          name="location"
          required
          placeholder="Ej: Palermo, CABA"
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
          Detalles del evento *
        </span>
        <textarea
          name="message"
          required
          rows={3}
          placeholder="Contanos horario aproximado, invitados o canciones especiales..."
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
            Enviando...
          </>
        ) : (
          "Solicitar presupuesto"
        )}
      </button>
    </form>
  );
}
