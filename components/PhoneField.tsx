import { countryCodes, DEFAULT_DIAL_CODE } from "@/lib/countries";

// Country code dropdown joined to the number input. The server action
// combines `country_code` + `phone` into one international number.
export default function PhoneField({ id, required = true }: { id: string; required?: boolean }) {
  return (
    <div className="phone-field">
      <select name="country_code" defaultValue={DEFAULT_DIAL_CODE} aria-label="Country code" className="phone-field_code">
        {countryCodes.map((c) => (
          <option key={c.code} value={c.code} title={c.label}>
            {c.short}
          </option>
        ))}
      </select>
      <input
        type="tel"
        id={id}
        name="phone"
        className="phone-field_number"
        placeholder="50 123 4567"
        inputMode="tel"
        autoComplete="tel-national"
        required={required}
      />
    </div>
  );
}
