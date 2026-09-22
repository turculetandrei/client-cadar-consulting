"use client";

import Link from "next/link";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import { validateCallback } from "@/lib/validate";
import { useContactForm, inputClass } from "@/components/forms/use-contact-form";

const EMPTY = { nume: "", telefon: "", consent: false };

export default function CallbackForm() {
  const { values, errors, status, serverError, update, handleSubmit } = useContactForm({
    formName: "callback",
    validate: validateCallback,
    initialValues: EMPTY,
  });

  if (status === "success") {
    return (
      <p role="status" className="border-line bg-surface text-ink rounded-md border p-6 text-sm">
        Mulțumim! Vă vom suna înapoi în cel mai scurt timp.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <Field id="cb-nume" label="Nume și prenume" error={errors.nume} required>
        <input
          id="cb-nume"
          name="nume"
          value={values.nume}
          onChange={update("nume")}
          aria-invalid={Boolean(errors.nume)}
          aria-describedby={errors.nume ? "cb-nume-error" : undefined}
          className={inputClass}
        />
      </Field>

      <Field id="cb-telefon" label="Telefon" error={errors.telefon} required>
        <input
          id="cb-telefon"
          name="telefon"
          type="tel"
          inputMode="tel"
          value={values.telefon}
          onChange={update("telefon")}
          aria-invalid={Boolean(errors.telefon)}
          aria-describedby={errors.telefon ? "cb-telefon-error" : undefined}
          className={inputClass}
        />
      </Field>

      <Field id="cb-consent" label="" error={errors.consent}>
        <label htmlFor="cb-consent" className="text-muted flex items-start gap-3 text-xs leading-relaxed">
          <input
            id="cb-consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={update("consent")}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "cb-consent-error" : undefined}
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

      <Button type="submit" variant="secondary" disabled={status === "sending"}>
        {status === "sending" ? "Se trimite…" : "Doresc să fiu contactat"}
      </Button>
    </form>
  );
}
