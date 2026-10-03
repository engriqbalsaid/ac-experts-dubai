"use client";

import { usePathname } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { sendEnquiry, type ContactState } from "@/app/actions";
import PhoneField from "@/components/PhoneField";

const initialState: ContactState = { status: "idle", message: "" };

// The "Get A Free Consultation" popup from the original site. It opens when
// any `.openFormButton` element is clicked; delegation is used because slick
// clones slides, so the trigger may not exist when this component mounts.
export default function PopupForm() {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(sendEnquiry, initialState);
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.(".openFormButton")) setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div
      id="popupForm"
      className={`popup${open ? " is-open" : ""}`}
      onClick={(e) => e.target === e.currentTarget && setOpen(false)}
    >
      <div className="popup-content">
        <span id="closeFormButton" className="close" onClick={() => setOpen(false)}>
          &times;
        </span>
        <h4>Get A Free Consultation </h4>
        {state.status === "success" ? (
          <p>{state.message}</p>
        ) : (
          <form id="contactForm" action={formAction}>
            <input type="hidden" name="source" value={pathname} />
            <input type="hidden" name="form" value="popup" />
            <input type="hidden" name="service" value="AC Repair" />
            <label htmlFor="popup-name">Name:</label>
            <input type="text" id="popup-name" name="name" required />

            <label htmlFor="popup-phone">Phone:</label>
            <PhoneField id="popup-phone" />

            <label htmlFor="popup-email">Email:</label>
            <input type="email" id="popup-email" name="email" required />

            <label htmlFor="popup-message">Message:</label>
            <textarea id="popup-message" name="message" required></textarea>

            {state.status === "error" && <p style={{ color: "red" }}>{state.message}</p>}
            <button type="submit" disabled={pending}>
              {pending ? "Sending..." : "Submit"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
