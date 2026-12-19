// ─────────────────────────────────────────────────────────────
// All the business details shown on the site live here.
// Edit these once and every page updates.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "SwiftShip",
  legalName: "SwiftShip Logistics",
  tagline: "International parcel delivery",

  // TODO: replace with your real contact details before launch
  phone: "+1 443 613 5893",
  phoneHref: "https://wa.me/14436135893",
  whatsapp: "https://wa.me/14436135893",
  // Leave address empty ("") to hide it. Add one like "12 Example Street, City" to show it.
  address: "",
  hoursNote: "All times are local to our support office.",
  hours: [
    { days: "Monday to Friday", time: "8am – 8pm" },
    { days: "Saturday", time: "9am – 5pm" },
    { days: "Sunday", time: "Closed" },
  ],
};

export const services = [
  {
    slug: "express",
    name: "Express",
    short: "Our fastest door-to-door option, with priority customs handling.",
    time: "1–3 business days",
    details: [
      "Pickup the same or next business day",
      "Priority clearance at customs",
      "Live tracking at every scan",
      "Parcels up to 30 kg",
    ],
  },
  {
    slug: "standard",
    name: "Standard",
    short: "Reliable international delivery at a lower price when you're not in a rush.",
    time: "5–10 business days",
    details: [
      "Scheduled pickup from your door",
      "Customs paperwork prepared for you",
      "Tracking from pickup to delivery",
      "Parcels up to 50 kg",
    ],
  },
  {
    slug: "freight",
    name: "Freight and business",
    short: "Air and ocean freight, bulk shipping and accounts for online stores.",
    time: "Quoted per shipment",
    details: [
      "Pallets and multi-box shipments",
      "Air or ocean, depending on speed and budget",
      "One tracking link per customer order",
      "Monthly invoicing and a named account manager",
    ],
  },
];

// Shown as the network line on the home page. Order matters: it's drawn as a route.
export const hubs = ["New York", "London", "Frankfurt", "Dubai", "Johannesburg", "Singapore", "Sydney"];

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];
