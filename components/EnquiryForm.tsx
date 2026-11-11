"use client";

import { useActionState, useId } from "react";
import { sendEnquiry, type ContactState } from "@/app/actions";
import PhoneField from "@/components/PhoneField";

const initialState: ContactState = { status: "idle", message: "" };

// Labelled form (label above each field). `source` records which page the
// enquiry came from.
export default function EnquiryForm({
  source,
  serviceOptions,
  areaOptions,
  defaultService = "",
  defaultArea = "",
}: {
  source: string;
  serviceOptions: string[];
  areaOptions: string[];
  defaultService?: string;
  defaultArea?: string;
}) {
  const [state, formAction, pending] = useActionState(sendEnquiry, initialState);
  const id = useId();

  return (
    <form
      action={formAction}
      className="enquiry-form"
      // Declarative WebMCP: lets in-browser agents fill in this form; the visitor still submits it.
      {...({ toolname: "request_ac_technician", tooldescription: "Request an AC technician in Dubai. Fill in the details; the visitor reviews and submits the form." } as Record<string, string>)}
    >
      <input type="hidden" name="source" value={source} />
      <input type="hidden" name="form" value="enquiry" />
      {/* Honeypot: hidden from people, tempting for bots. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="row gx-3">
        <div className="col-md-6 field">
          <label htmlFor={`${id}-name`}>
            Full name <span className="req">*</span>
          </label>
          <input type="text" id={`${id}-name`} name="name" className="field-input" placeholder="e.g. Ahmed Khan" autoComplete="name" required />
        </div>
        <div className="col-md-6 field">
          <label htmlFor={`${id}-phone`}>
            Phone number <span className="req">*</span>
          </label>
          <PhoneField id={`${id}-phone`} />
        </div>
        <div className="col-12 field">
          <label htmlFor={`${id}-email`}>
            Email <span className="optional">(optional)</span>
          </label>
          <input type="email" id={`${id}-email`} name="email" className="field-input" placeholder="you@example.com" autoComplete="email" />
        </div>
        <div className="col-md-6 field">
          <label htmlFor={`${id}-service`}>Required service</label>
          <div className="select-wrap">
            <select id={`${id}-service`} name="service" className="field-input" defaultValue={defaultService}>
              <option value="">Select a service</option>
              {serviceOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
        <div className="col-md-6 field">
          <label htmlFor={`${id}-area`}>Your area</label>
          <div className="select-wrap">
            <select id={`${id}-area`} name="area" className="field-input" defaultValue={defaultArea}>
              <option value="">Select an area</option>
              {areaOptions.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
              <option value="Other area in Dubai">Other area in Dubai</option>
            </select>
          </div>
        </div>
        <div className="col-12 field">
          <label htmlFor={`${id}-message`}>Tell us what needs to be done</label>
          <textarea id={`${id}-message`} name="message" rows={4} className="field-input" placeholder="Briefly describe the issue or work required"></textarea>
        </div>
        <div className="col-12">
          <button type="submit" className="themeholy-btn btn-fw" disabled={pending}>
            {pending ? "Sending..." : "Request a Free Quote"}
            {!pending && <i className="far fa-paper-plane" aria-hidden="true"></i>}
          </button>
        </div>
      </div>
      <p className={`form-messages mb-0 mt-3 ${state.status === "idle" ? "" : state.status}`} aria-live="polite">
        {state.message}
      </p>
    </form>
  );
}
