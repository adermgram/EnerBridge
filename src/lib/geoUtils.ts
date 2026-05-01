export const ISO_TO_NAME: Record<string, string> = {
  DZ: "Algeria", AO: "Angola", BJ: "Benin", BW: "Botswana", BF: "Burkina Faso",
  BI: "Burundi", CV: "Cabo Verde", CM: "Cameroon", CF: "Central African Republic",
  TD: "Chad", KM: "Comoros", CG: "Congo", CD: "DR Congo", DJ: "Djibouti",
  EG: "Egypt", GQ: "Equatorial Guinea", ER: "Eritrea", SZ: "Eswatini", ET: "Ethiopia",
  GA: "Gabon", GM: "Gambia", GH: "Ghana", GN: "Guinea", GW: "Guinea-Bissau",
  CI: "Côte d'Ivoire", KE: "Kenya", LS: "Lesotho", LR: "Liberia", LY: "Libya",
  MG: "Madagascar", MW: "Malawi", ML: "Mali", MR: "Mauritania", MU: "Mauritius",
  MA: "Morocco", MZ: "Mozambique", NA: "Namibia", NE: "Niger", NG: "Nigeria",
  RW: "Rwanda", ST: "São Tomé", SN: "Senegal", SC: "Seychelles", SL: "Sierra Leone",
  SO: "Somalia", ZA: "South Africa", SS: "South Sudan", SD: "Sudan", TZ: "Tanzania",
  TG: "Togo", TN: "Tunisia", UG: "Uganda", ZM: "Zambia", ZW: "Zimbabwe",
  LI: "Libya", SW: "Swaziland",
};

export function countryCodeToName(code: string): string {
  return ISO_TO_NAME[code] ?? code;
}

export function nameToCode(name: string): string | undefined {
  return Object.entries(ISO_TO_NAME).find(([, n]) => n === name)?.[0];
}
