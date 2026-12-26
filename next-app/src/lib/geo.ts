const CONTINENT_NAMES: Record<string, string> = {
  AF: "Africa",
  AN: "Antarctica",
  AS: "Asia",
  EU: "Europe",
  NA: "North America",
  OC: "Oceania",
  SA: "South America",
};

const regionDisplay = new Intl.DisplayNames(["en"], { type: "region" });

function decodeHeaderValue(raw: string | null): string | undefined {
  const trimmed = raw?.trim();
  if (!trimmed) return undefined;
  try {
    return decodeURIComponent(trimmed);
  } catch {
    return trimmed;
  }
}

export function extractGeoFromHeaders(reqHeaders: Headers): {
  country?: string;
  city?: string;
  continent?: string;
} {
  const rawCountry =
    reqHeaders.get("x-vercel-ip-country") || reqHeaders.get("cf-ipcountry");
  const countryCode = rawCountry?.trim().toUpperCase();

  let country: string | undefined;
  if (countryCode && /^[A-Z]{2}$/.test(countryCode) && countryCode !== "XX") {
    try {
      country = regionDisplay.of(countryCode) || countryCode;
    } catch {
      country = countryCode;
    }
  }

  const city = decodeHeaderValue(
    reqHeaders.get("x-vercel-ip-city") || reqHeaders.get("cf-ipcity")
  );

  const rawContinent =
    reqHeaders.get("x-vercel-ip-continent") ||
    reqHeaders.get("cf-ipcontinent");
  const continentCode = rawContinent?.trim().toUpperCase();
  const continent = continentCode
    ? CONTINENT_NAMES[continentCode] || undefined
    : undefined;

  return { country, city, continent };
}
