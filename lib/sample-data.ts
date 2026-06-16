import type { Customer } from "./types";

interface RawSample {
  name: string;
  email: string;
  phone: string;
  address: string;
}

const RAW: RawSample[] = [
  // Columbia, MD — 8
  { name: "Amelia Carter", email: "amelia.carter@example.com", phone: "(410) 555-0142", address: "10275 Little Patuxent Pkwy, Columbia, MD 21044" },
  { name: "Marcus Reed", email: "marcus.reed@example.com", phone: "(410) 555-0119", address: "6181 Old Dobbin Ln, Columbia, MD 21045" },
  { name: "Priya Shah", email: "priya.shah@example.com", phone: "(443) 555-0188", address: "8950 Route 108, Columbia, MD 21045" },
  { name: "Jordan Blake", email: "jordan.blake@example.com", phone: "(410) 555-0167", address: "9385 Gerwig Ln, Columbia, MD 21046" },
  { name: "Sofia Martinez", email: "sofia.martinez@example.com", phone: "(443) 555-0124", address: "5450 Knoll North Dr, Columbia, MD 21045" },
  { name: "Daniel Kim", email: "daniel.kim@example.com", phone: "(410) 555-0136", address: "7090 Deepage Dr, Columbia, MD 21045" },
  { name: "Olivia Brennan", email: "olivia.brennan@example.com", phone: "(443) 555-0150", address: "10630 Little Patuxent Pkwy, Columbia, MD 21044" },
  { name: "Wesley Tran", email: "wesley.tran@example.com", phone: "(410) 555-0178", address: "5950 Symphony Woods Rd, Columbia, MD 21044" },

  // Baltimore, MD — 6
  { name: "Hannah Clarke", email: "hannah.clarke@example.com", phone: "(410) 555-0211", address: "100 Light St, Baltimore, MD 21202" },
  { name: "Ethan Vasquez", email: "ethan.vasquez@example.com", phone: "(443) 555-0229", address: "401 E Pratt St, Baltimore, MD 21202" },
  { name: "Naomi Bennett", email: "naomi.bennett@example.com", phone: "(410) 555-0234", address: "200 W Pratt St, Baltimore, MD 21201" },
  { name: "Liam Chen", email: "liam.chen@example.com", phone: "(443) 555-0245", address: "2400 Boston St, Baltimore, MD 21224" },
  { name: "Aisha Walker", email: "aisha.walker@example.com", phone: "(410) 555-0258", address: "1715 Aliceanna St, Baltimore, MD 21231" },
  { name: "Noah Foster", email: "noah.foster@example.com", phone: "(443) 555-0263", address: "3400 N Charles St, Baltimore, MD 21218" },

  // Washington, DC — 5
  { name: "Isabella Rivera", email: "isabella.rivera@example.com", phone: "(202) 555-0312", address: "1600 Pennsylvania Ave NW, Washington, DC 20500" },
  { name: "Caleb Hughes", email: "caleb.hughes@example.com", phone: "(202) 555-0324", address: "800 F St NW, Washington, DC 20004" },
  { name: "Mia Patel", email: "mia.patel@example.com", phone: "(202) 555-0337", address: "1100 H St NE, Washington, DC 20002" },
  { name: "Julian Park", email: "julian.park@example.com", phone: "(202) 555-0348", address: "2401 M St NW, Washington, DC 20037" },
  { name: "Zara Ahmed", email: "zara.ahmed@example.com", phone: "(202) 555-0359", address: "1200 Half St SE, Washington, DC 20003" },

  // Annapolis, MD — 4
  { name: "Thomas Greene", email: "thomas.greene@example.com", phone: "(410) 555-0411", address: "1 State Cir, Annapolis, MD 21401" },
  { name: "Lila Hayes", email: "lila.hayes@example.com", phone: "(443) 555-0423", address: "110 Compromise St, Annapolis, MD 21401" },
  { name: "Owen Bishop", email: "owen.bishop@example.com", phone: "(410) 555-0435", address: "2002 West St, Annapolis, MD 21401" },
  { name: "Eva Romano", email: "eva.romano@example.com", phone: "(443) 555-0447", address: "126 West St, Annapolis, MD 21401" },

  // Silver Spring, MD — 4
  { name: "Henry Caldwell", email: "henry.caldwell@example.com", phone: "(301) 555-0512", address: "8484 Georgia Ave, Silver Spring, MD 20910" },
  { name: "Ava Sullivan", email: "ava.sullivan@example.com", phone: "(240) 555-0524", address: "12110 Veirs Mill Rd, Silver Spring, MD 20906" },
  { name: "Benjamin Cole", email: "benjamin.cole@example.com", phone: "(301) 555-0536", address: "919 Ellsworth Dr, Silver Spring, MD 20910" },
  { name: "Maya Russo", email: "maya.russo@example.com", phone: "(240) 555-0548", address: "8661 Colesville Rd, Silver Spring, MD 20910" },

  // Arlington, VA — 3
  { name: "Lucas Wright", email: "lucas.wright@example.com", phone: "(703) 555-0611", address: "1100 Wilson Blvd, Arlington, VA 22209" },
  { name: "Chloe Donovan", email: "chloe.donovan@example.com", phone: "(571) 555-0623", address: "2900 Clarendon Blvd, Arlington, VA 22201" },
  { name: "Adrian Lopez", email: "adrian.lopez@example.com", phone: "(703) 555-0635", address: "1201 S Joyce St, Arlington, VA 22202" },
];

export function getSampleCustomers(): Customer[] {
  return RAW.map((r, i) => ({
    id: `sample_${i}`,
    name: r.name,
    email: r.email,
    phone: r.phone,
    address: r.address,
    lat: null,
    lng: null,
    city: "",
    state: "",
    geocoded: false,
  }));
}

// Pre-geocoded coordinates so the sample loads instantly without hitting
// Nominatim (avoids rate limiting on the demo path).
const SAMPLE_COORDS: Array<{ lat: number; lng: number; city: string; state: string }> = [
  // Columbia, MD
  { lat: 39.2156, lng: -76.8584, city: "Columbia", state: "Maryland" },
  { lat: 39.1975, lng: -76.8323, city: "Columbia", state: "Maryland" },
  { lat: 39.2012, lng: -76.8527, city: "Columbia", state: "Maryland" },
  { lat: 39.1862, lng: -76.8155, city: "Columbia", state: "Maryland" },
  { lat: 39.2098, lng: -76.8401, city: "Columbia", state: "Maryland" },
  { lat: 39.2031, lng: -76.8478, city: "Columbia", state: "Maryland" },
  { lat: 39.2178, lng: -76.8612, city: "Columbia", state: "Maryland" },
  { lat: 39.2123, lng: -76.8569, city: "Columbia", state: "Maryland" },
  // Baltimore, MD
  { lat: 39.2867, lng: -76.6116, city: "Baltimore", state: "Maryland" },
  { lat: 39.2864, lng: -76.6098, city: "Baltimore", state: "Maryland" },
  { lat: 39.2895, lng: -76.6209, city: "Baltimore", state: "Maryland" },
  { lat: 39.2785, lng: -76.5816, city: "Baltimore", state: "Maryland" },
  { lat: 39.2823, lng: -76.5934, city: "Baltimore", state: "Maryland" },
  { lat: 39.3289, lng: -76.6157, city: "Baltimore", state: "Maryland" },
  // Washington, DC
  { lat: 38.8977, lng: -77.0365, city: "Washington", state: "District of Columbia" },
  { lat: 38.8975, lng: -77.0237, city: "Washington", state: "District of Columbia" },
  { lat: 38.9001, lng: -77.0028, city: "Washington", state: "District of Columbia" },
  { lat: 38.9051, lng: -77.0535, city: "Washington", state: "District of Columbia" },
  { lat: 38.8757, lng: -77.0058, city: "Washington", state: "District of Columbia" },
  // Annapolis, MD
  { lat: 38.9786, lng: -76.4914, city: "Annapolis", state: "Maryland" },
  { lat: 38.9762, lng: -76.4889, city: "Annapolis", state: "Maryland" },
  { lat: 38.9812, lng: -76.5034, city: "Annapolis", state: "Maryland" },
  { lat: 38.9789, lng: -76.4956, city: "Annapolis", state: "Maryland" },
  // Silver Spring, MD
  { lat: 38.9907, lng: -77.0261, city: "Silver Spring", state: "Maryland" },
  { lat: 39.0578, lng: -77.0623, city: "Silver Spring", state: "Maryland" },
  { lat: 38.9923, lng: -77.0257, city: "Silver Spring", state: "Maryland" },
  { lat: 38.9938, lng: -77.0273, city: "Silver Spring", state: "Maryland" },
  // Arlington, VA
  { lat: 38.8957, lng: -77.0717, city: "Arlington", state: "Virginia" },
  { lat: 38.8867, lng: -77.0945, city: "Arlington", state: "Virginia" },
  { lat: 38.8612, lng: -77.0598, city: "Arlington", state: "Virginia" },
];

export function getSampleCustomersGeocoded(): Customer[] {
  return RAW.map((r, i) => {
    const coord = SAMPLE_COORDS[i];
    return {
      id: `sample_${i}`,
      name: r.name,
      email: r.email,
      phone: r.phone,
      address: r.address,
      lat: coord.lat,
      lng: coord.lng,
      city: coord.city,
      state: coord.state,
      geocoded: true,
    };
  });
}
