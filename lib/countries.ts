// Country dialling codes offered in the phone fields. UAE first (default),
// then GCC neighbours and the most common expat home countries in Dubai.
// Shared by the forms (client) and the server action (validation).

export const DEFAULT_DIAL_CODE = "+971";

export const countryCodes = [
  { code: "+971", label: "🇦🇪 UAE (+971)", short: "🇦🇪 +971" },
  { code: "+966", label: "🇸🇦 Saudi Arabia (+966)", short: "🇸🇦 +966" },
  { code: "+968", label: "🇴🇲 Oman (+968)", short: "🇴🇲 +968" },
  { code: "+974", label: "🇶🇦 Qatar (+974)", short: "🇶🇦 +974" },
  { code: "+965", label: "🇰🇼 Kuwait (+965)", short: "🇰🇼 +965" },
  { code: "+973", label: "🇧🇭 Bahrain (+973)", short: "🇧🇭 +973" },
  { code: "+91", label: "🇮🇳 India (+91)", short: "🇮🇳 +91" },
  { code: "+92", label: "🇵🇰 Pakistan (+92)", short: "🇵🇰 +92" },
  { code: "+63", label: "🇵🇭 Philippines (+63)", short: "🇵🇭 +63" },
  { code: "+880", label: "🇧🇩 Bangladesh (+880)", short: "🇧🇩 +880" },
  { code: "+20", label: "🇪🇬 Egypt (+20)", short: "🇪🇬 +20" },
  { code: "+962", label: "🇯🇴 Jordan (+962)", short: "🇯🇴 +962" },
  { code: "+961", label: "🇱🇧 Lebanon (+961)", short: "🇱🇧 +961" },
  { code: "+44", label: "🇬🇧 United Kingdom (+44)", short: "🇬🇧 +44" },
  { code: "+1", label: "🇺🇸 USA / Canada (+1)", short: "🇺🇸 +1" },
  { code: "+7", label: "🇷🇺 Russia (+7)", short: "🇷🇺 +7" },
  { code: "+49", label: "🇩🇪 Germany (+49)", short: "🇩🇪 +49" },
  { code: "+33", label: "🇫🇷 France (+33)", short: "🇫🇷 +33" },
];

export const isKnownDialCode = (code: string) => countryCodes.some((c) => c.code === code);
