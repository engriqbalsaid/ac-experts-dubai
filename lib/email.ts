import "server-only";
import { Resend } from "resend";
import type { EnquiryRow } from "@/lib/supabase";

// Where new-enquiry notifications are sent. Override with NOTIFY_EMAIL.
const DEFAULT_NOTIFY_EMAIL = "iqbalsaid99@gmail.com";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const LABELS: [keyof EnquiryRow, string][] = [
  ["name", "Name"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["service", "Service"],
  ["area", "Area"],
  ["message", "Message"],
  ["source_page", "Submitted from"],
];

export async function sendEnquiryNotification(enquiry: EnquiryRow, siteUrl: string) {
  const { RESEND_API_KEY, RESEND_FROM_EMAIL, NOTIFY_EMAIL } = process.env;
  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL) {
    throw new Error("RESEND_API_KEY / RESEND_FROM_EMAIL are not configured");
  }

  const rows = LABELS.filter(([k]) => enquiry[k]);
  const phoneDigits = enquiry.phone.replace(/[^\d+]/g, "");
  const waNumber = phoneDigits.replace(/^\+/, "").replace(/^0/, "971");

  const html = `
  <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#161921">
    <div style="background:#E83A15;color:#fff;padding:18px 24px">
      <h2 style="margin:0;font-size:20px">New AC enquiry</h2>
      <p style="margin:4px 0 0;font-size:14px">${escapeHtml(enquiry.service ?? "General enquiry")}${enquiry.area ? ` · ${escapeHtml(enquiry.area)}` : ""}</p>
    </div>
    <table cellpadding="10" style="width:100%;border-collapse:collapse;font-size:15px">
      ${rows
        .map(
          ([k, label]) => `<tr style="border-bottom:1px solid #eee">
            <td style="width:130px;color:#646464;vertical-align:top">${label}</td>
            <td style="white-space:pre-wrap">${escapeHtml(
              k === "source_page" ? `${siteUrl}${enquiry[k]}` : String(enquiry[k]),
            )}</td></tr>`,
        )
        .join("")}
    </table>
    <p style="padding:16px 0">
      <a href="tel:${escapeHtml(phoneDigits)}" style="background:#E83A15;color:#fff;padding:10px 18px;text-decoration:none;margin-right:8px">Call customer</a>
      <a href="https://wa.me/${escapeHtml(waNumber)}" style="background:#25D366;color:#fff;padding:10px 18px;text-decoration:none">WhatsApp customer</a>
    </p>
  </div>`;

  const text = rows
    .map(([k, label]) => `${label}: ${k === "source_page" ? siteUrl + enquiry[k] : enquiry[k]}`)
    .join("\n");

  const resend = new Resend(RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: `AC Experts Dubai <${RESEND_FROM_EMAIL}>`,
    to: [NOTIFY_EMAIL || DEFAULT_NOTIFY_EMAIL],
    replyTo: enquiry.email ?? undefined,
    subject: `New AC enquiry: ${enquiry.name} – ${enquiry.service ?? "General enquiry"}`,
    html,
    text,
  });
  if (error) throw new Error(`Resend: ${error.name} – ${error.message}`);
}
