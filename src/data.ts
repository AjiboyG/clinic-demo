export type Slot = {
  id: string;
  date: string;
  time: string;
  timeShort: string;
};

export type Treatment = {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
};

export const SLOTS: Slot[] = [
  { id: "tue-23", date: "Tue 23 Dec", time: "09:20", timeShort: "9:20" },
  { id: "fri-26", date: "Fri 26 Dec", time: "11:40", timeShort: "11:40" },
  { id: "sat-27", date: "Sat 27 Dec", time: "08:50", timeShort: "8:50" },
  { id: "mon-29", date: "Mon 29 Dec", time: "15:10", timeShort: "15:10" },
];

export const heldLabel = (slot: Slot) => `${slot.date}, ${slot.timeShort}`;

export const holdMessage = (slot: Slot) =>
  `Please hold ${slot.date}, ${slot.timeShort} for me.`;

export const TREATMENTS: Treatment[] = [
  {
    id: "check-ups",
    name: "Check-ups and hygiene",
    description:
      "A full examination, a scale and polish, and plain advice on what you need now and what can wait. New patients get a written plan before any treatment starts.",
    price: "from £45",
    duration: "Usually 30 to 45 minutes",
  },
  {
    id: "whitening",
    name: "Whiter teeth",
    description:
      "Professional whitening done safely in the clinic, with custom trays for top-ups at home. We match the shade to your teeth, not to a chart.",
    price: "from £310",
    duration: "Usually 60 to 90 minutes",
  },
  {
    id: "fillings",
    name: "Fillings and crowns",
    description:
      "Tooth-coloured fillings and strong ceramic crowns, matched to the shade of your own teeth. We repair what is there and leave the rest alone.",
    price: "from £140",
    duration: "Usually 30 to 60 minutes",
  },
  {
    id: "aligners",
    name: "Clear aligners",
    description:
      "Straighten your teeth without metal braces. A digital scan shows the result before you start, and we check your progress at each stage.",
    price: "from £1,950",
    duration: "Usually 6 to 12 months",
  },
  {
    id: "implants",
    name: "Implants",
    description:
      "A missing tooth, replaced. Planned in 3D and placed by a dentist who does this every week, with the crown included in the plan.",
    price: "from £2,290",
    duration: "Usually 3 to 6 months, start to finish",
  },
  {
    id: "emergency",
    name: "Emergency visits",
    description:
      "Toothache, a chipped tooth or a lost crown. Call us first and we will fit you in the same day when we can.",
    price: "from £85",
    duration: "Usually 20 to 40 minutes",
  },
];

export const BOOKING_TREATMENTS = [
  "Check-up or new patient exam",
  "Whitening",
  "Filling, crown or root canal",
  "Clear aligners",
  "Implants",
  "Emergency visit",
];

export const BOOKING_TIMES = [
  "Any time",
  "Morning",
  "Afternoon",
  "Saturday morning",
];

export const PRICES = [
  { name: "New patient examination", price: "£45" },
  { name: "Routine check-up", price: "£38" },
  { name: "Scale and polish with the hygienist", price: "£65" },
  { name: "Tooth-coloured filling", price: "from £140" },
  { name: "Root canal treatment", price: "from £420" },
  { name: "Ceramic crown", price: "from £620" },
  { name: "Professional whitening", price: "from £310" },
  { name: "Clear aligner treatment", price: "from £1,950" },
  { name: "Dental implant including crown", price: "from £2,290" },
];

export const TICKER_ITEMS = [
  "Same-week appointments",
  "Clear prices before treatment",
  "Open Saturdays",
  "Emergencies seen the same day",
];

export const NAV_ITEMS = [
  { href: "#treatments", label: "Treatments" },
  { href: "#prices", label: "Prices" },
  { href: "#visit", label: "Your visit" },
  { href: "#book", label: "Book" },
];
