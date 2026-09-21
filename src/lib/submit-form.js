/**
 * ============================================================================
 *  THE ONLY BACKEND INTEGRATION POINT IN THIS PROJECT.
 * ============================================================================
 *
 *  Replace the body of `submitForm` with a real request. Nothing else in the
 *  codebase needs to change — both forms already handle loading, success and
 *  error states based on what this function returns.
 *
 *  CALLED WITH
 *    formName : "consultation" | "callback"
 *    payload  : {
 *                 nume:    string,
 *                 telefon: string,
 *                 email?:  string,   // consultation form only, optional
 *                 mesaj?:  string,   // consultation form only, optional
 *                 consent: true      // always true; submit is blocked otherwise
 *               }
 *
 *  From "consultation", email/mesaj keys are ALWAYS PRESENT ("" when blank);
 *  from "callback" they are ABSENT entirely. Either way, check truthiness
 *  (if (payload.email)), never presence ('email' in payload).
 *
 *  RISK IF UNREPLACED: every submission silently "succeeds" with no data
 *  sent anywhere — see the runtime console.warn below.
 *
 *  MUST RETURN a Promise resolving to either:
 *    { ok: true }
 *    { ok: false, error: "<message shown to the user, in Romanian>" }
 *
 *  Do NOT throw. The forms do not catch — a rejected promise surfaces as an
 *  unhandled error instead of a message the user can read.
 *
 *  EXAMPLE REPLACEMENT
 *    export async function submitForm(formName, payload) {
 *      try {
 *        const res = await fetch("/api/contact", {
 *          method: "POST",
 *          headers: { "Content-Type": "application/json" },
 *          body: JSON.stringify({ form: formName, ...payload }),
 *        });
 *        if (!res.ok) return { ok: false, error: "Trimiterea a eșuat. Încercați din nou." };
 *        return { ok: true };
 *      } catch {
 *        return { ok: false, error: "Conexiune indisponibilă. Încercați din nou." };
 *      }
 *    }
 * ============================================================================
 */

export async function submitForm(formName, payload) {
  // STUB — no network request is made. Replace this entire body.
  console.warn(
    "[submit-form] STUB IS STILL IN PLACE — this form submitted nothing. " +
      "Replace the body of src/lib/submit-form.js with a real request.",
  );

  if (process.env.NODE_ENV !== "production") {
    console.info("[submit-form STUB]", formName, payload);
  }

  await new Promise((resolve) => setTimeout(resolve, 900));

  return { ok: true };
}
