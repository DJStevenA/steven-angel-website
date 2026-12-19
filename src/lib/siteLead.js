/**
 * siteLead — hands a lead with a phone number to the CRM's public intake
 * (/api/site-leads), which tells the WhatsApp bot to follow up.
 * Steven 17.12/19.12: only when a phone was given ("מי שהשאיר מייל שיהיה במייל").
 * Fire-and-forget: never blocks or breaks the form; the ghost-backend call
 * (e-mail to Steven + CRM card) stays as it was.
 */
const INTAKE = "https://steven.ninjabot360.com/api/site-leads?site=steven-angel.com";

export function sendSiteLead({ form, business, interest, name, phone, email, message }) {
  const p = String(phone || "").trim();
  if (!p) return;
  try {
    fetch(INTAKE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        form, business, interest,
        name: name || undefined,
        phone: p,
        email: email || undefined,
        message: message || undefined,
        page: typeof location !== "undefined" ? location.href : undefined,
        "bot-field": "",
      }),
    }).catch(() => {});
  } catch { /* never break the form */ }
}

/** InquiryForm productLine → bot routing (table agreed with the bot agent, 17.12). */
export function inquiryRouting(productLine) {
  if (productLine === "MM") return { form: "mix-mastering-inquiry", business: "music-production", interest: "mix-mastering" };
  if (productLine === "PL") return { form: "lessons-contact", business: "drop", interest: "production" };
  return { form: "ghost-inquiry", business: "music-production", interest: "ghost" };
}
