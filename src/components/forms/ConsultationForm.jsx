"use client";

import Link from "next/link";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import { validateConsultation } from "@/lib/validate";
import { useContactForm, inputClass } from "@/components/forms/use-contact-form";

const EMPTY = { nume: "", telefon: "", email: "", mesaj: "", consent: false };

export default function ConsultationForm() {
  const { values, errors, status, serverError, update, handleSubmit } = useContactForm({
    formName: "consultation",
    validate: validateConsultation,
    initialValues: EMPTY,
  });

  if (status === "success") {
    return (
      <p role="status" className="border-line bg-surface-alt text-ink rounded-md border p-6 text-sm">
        Mulțumim! Am primit solicitarea dumneavoastră și vă vom contacta în cel mai scurt timp.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <Field id="nume" label="Nume și prenume" error={errors.nume} required>
        <input
          id="nume"
          name="nume"
          value={values.nume}
          onChange={update("nume")}
          aria-invalid={Boolean(errors.nume)}
          aria-describedby={errors.nume ? "nume-error" : undefined}
          className={inputClass}
        />
      </Field>

      <Field id="telefon" label="Telefon" error={errors.telefon} required>
        <input
          id="telefon"
          name="telefon"
          type="tel"
          inputMode="tel"
          value={values.telefon}
          onChange={update("telefon")}
          aria-invalid={Boolean(errors.telefon)}
          aria-describedby={errors.telefon ? "telefon-error" : undefined}
          className={inputClass}
        />
      </Field>

      <Field id="email" label="Email (opțional)" error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={update("email")}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={inputClass}
        />
      </Field>

      <Field id="mesaj" label="Detalii despre proiect (opțional)" error={errors.mesaj}>
        <textarea
          id="mesaj"
          name="mesaj"
          rows={4}
          value={values.mesaj}
          onChange={update("mesaj")}
          className={inputClass}
        />
      </Field>

      <Field id="consent" label="" error={errors.consent}>
        <label htmlFor="consent" className="text-muted flex items-start gap-3 text-xs leading-relaxed">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={update("consent")}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="accent-brand mt-0.5 size-4 shrink-0"
          />
          <span>
            Sunt de acord cu prelucrarea datelor personale și sunt de acord cu{" "}
            <Link
              href="/termeni"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="acordul utilizatorului (se deschide într-o filă nouă)"
              className="text-brand underline underline-offset-2"
            >
              acordul utilizatorului
            </Link>{" "}
            și{" "}
            <Link
              href="/politica-de-confidentialitate"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="politica de confidențialitate (se deschide într-o filă nouă)"
              className="text-brand underline underline-offset-2"
            >
              politica de confidențialitate
            </Link>
            .
          </span>
        </label>
      </Field>

      {serverError && (
        <p role="alert" className="text-accent text-sm">
          {serverError}
        </p>
      )}

      <Button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Se trimite…" : "Trimite solicitarea"}
      </Button>
    </form>
  );
}
