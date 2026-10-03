"use server";

import { DEFAULT_DIAL_CODE, isKnownDialCode } from "@/lib/countries";
import { sendEnquiryNotification } from "@/lib/email";
import { site } from "@/lib/site";
import { ENQUIRIES_TABLE, getSupabase, type EnquiryRow } from "@/lib/supabase";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
};

const MAX = { name: 100, phone: 30, email: 200, service: 100, area: 100, message: 2000, source: 200 };

const field = (formData: FormData, key: string, max: number) =>
  String(formData.get(key) ?? "").trim().slice(0, max);

const SUCCESS: ContactState = { status: "success", message: "Thank you! We'll contact you shortly." };
const FAILURE: ContactState = {
  status: "error",
  message: "Sorry, we couldn't send your message. Please call or WhatsApp us instead.",
};

// Combine the chosen country code with the local number, e.g. "+971" +
// "050 123 4567" -> "+971 50 123 4567". A number already typed with "+" or
// "00" is kept as an international number.
function withDialCode(code: string, number: string) {
  if (!number) return "";
  if (number.startsWith("+")) return number;
  if (number.startsWith("00")) return `+${number.slice(2)}`;
  const dial = isKnownDialCode(code) ? code : DEFAULT_DIAL_CODE;
  return `${dial} ${number.replace(/^0+/, "")}`;
}

export async function sendEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real users never see or fill this field; bots usually do.
  if (field(formData, "website", 200)) return SUCCESS;

  const name = field(formData, "name", MAX.name);
  const phone = withDialCode(field(formData, "country_code", 6), field(formData, "phone", MAX.phone));
  const email = field(formData, "email", MAX.email);

  if (!name || !phone) {
    return { status: "error", message: "Please enter your name and phone number." };
  }
  if (!/^\+\d[\d\s()-]{6,}$/.test(phone) || phone.replace(/\D/g, "").length > 15) {
    return { status: "error", message: "Please enter a valid phone number." };
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }

  const source = field(formData, "source", MAX.source);
  const enquiry: EnquiryRow = {
    name,
    phone,
    email: email || null,
    service: field(formData, "service", MAX.service) || null,
    area: field(formData, "area", MAX.area) || null,
    message: field(formData, "message", MAX.message) || null,
    // Only keep same-site paths, never arbitrary URLs.
    source_page: source.startsWith("/") ? source : null,
    form: field(formData, "form", 20) || null,
  };

  // Store and notify in parallel. The lead counts as captured if either works,
  // so a temporary outage of one service doesn't lose the enquiry.
  const supabase = getSupabase();
  const [saved, emailed] = await Promise.allSettled([
    supabase
      ? supabase
          .from(ENQUIRIES_TABLE)
          .insert(enquiry)
          .then(({ error }) => {
            if (error) throw new Error(`Supabase: ${error.message}`);
          })
      : Promise.reject(new Error("SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are not configured")),
    sendEnquiryNotification(enquiry, site.url),
  ]);

  if (saved.status === "rejected") console.error("Enquiry not saved:", saved.reason);
  if (emailed.status === "rejected") console.error("Enquiry email not sent:", emailed.reason);

  return saved.status === "fulfilled" || emailed.status === "fulfilled" ? SUCCESS : FAILURE;
}
