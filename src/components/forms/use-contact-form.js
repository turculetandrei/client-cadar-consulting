"use client";

import { useState } from "react";
import { submitForm } from "@/lib/submit-form";

export const inputClass =
  "border-line bg-surface text-ink min-h-11 rounded-md border px-3 py-2 text-sm outline-none transition-colors focus:border-brand";

export function useContactForm({ formName, validate, initialValues }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverError, setServerError] = useState("");

  const update = (key) => (event) =>
    setValues((v) => ({
      ...v,
      [key]: event.target.type === "checkbox" ? event.target.checked : event.target.value,
    }));

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    const result = await submitForm(formName, values);

    if (result.ok) {
      setStatus("success");
      setValues(initialValues);
    } else {
      setStatus("error");
      setServerError(result.error);
    }
  }

  return { values, errors, status, serverError, update, handleSubmit };
}
