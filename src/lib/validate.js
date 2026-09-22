const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const required = (value) => typeof value === "string" && value.trim().length > 0;
const digits = (value) => (value ?? "").replace(/\D/g, "");

export function validateConsultation(values) {
  const errors = {};

  if (!required(values.nume)) errors.nume = "Vă rugăm să completați numele.";
  if (digits(values.telefon).length < 9)
    errors.telefon = "Vă rugăm să introduceți un număr de telefon valid.";
  if (required(values.email) && !EMAIL.test(values.email.trim()))
    errors.email = "Adresa de email nu pare validă.";
  if (!values.consent)
    errors.consent = "Este necesar acordul pentru prelucrarea datelor personale.";

  return errors;
}

export function validateCallback(values) {
  const errors = {};

  if (!required(values.nume)) errors.nume = "Vă rugăm să completați numele.";
  if (digits(values.telefon).length < 9)
    errors.telefon = "Vă rugăm să introduceți un număr de telefon valid.";
  if (!values.consent)
    errors.consent = "Este necesar acordul pentru prelucrarea datelor personale.";

  return errors;
}
