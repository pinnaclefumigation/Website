import { ALL_SUBURBS, type Province, type Suburb } from "./areas";

// Main towns and suburbs that service pages link to, grouped by province.
const FEATURED_AREA_NAMES: Record<Province, { city: string; suburbs: string[] }[]> = {
  Gauteng: [
    { city: "Johannesburg", suburbs: ["Sandton", "Randburg", "Rosebank", "Braamfontein", "Soweto", "Midrand"] },
    { city: "Pretoria", suburbs: ["Pretoria Central", "Centurion", "Hatfield", "Menlyn"] },
    { city: "East & West Rand", suburbs: ["Kempton Park", "Benoni", "Boksburg", "Roodepoort"] },
  ],
  "KwaZulu-Natal": [
    { city: "Durban", suburbs: ["Durban CBD", "Berea", "Umhlanga", "Westville", "Pinetown"] },
    { city: "North Coast & Midlands", suburbs: ["Ballito", "Pietermaritzburg"] },
  ],
  "Western Cape": [
    { city: "Cape Town", suburbs: ["Cape Town CBD", "Sea Point", "Claremont", "Bellville", "Durbanville"] },
    { city: "Winelands", suburbs: ["Stellenbosch", "Somerset West", "Paarl"] },
    { city: "Garden Route", suburbs: ["George CBD", "Wilderness", "Mossel Bay", "Knysna"] },
  ],
};

function resolve(name: string): Suburb {
  const suburb = ALL_SUBURBS.find((s) => s.name === name);
  // Fail the build rather than publish a broken link.
  if (!suburb) throw new Error(`Featured area "${name}" is not in ALL_SUBURBS`);
  return suburb;
}

export const FEATURED_AREAS: Record<Province, { city: string; suburbs: Suburb[] }[]> = Object.fromEntries(
  Object.entries(FEATURED_AREA_NAMES).map(([province, groups]) => [
    province,
    groups.map((g) => ({ city: g.city, suburbs: g.suburbs.map(resolve) })),
  ])
) as Record<Province, { city: string; suburbs: Suburb[] }[]>;
