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
  amount: string;
  duration: string;
  includes: string[];
  image: string;
  imageAlt: string;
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
    amount: "£45",
    duration: "Usually 30 to 45 minutes",
    includes: [
      "A full examination of your teeth and gums",
      "Scale and polish with the hygienist",
      "A written plan with costs before anything starts",
    ],
    image: "images/t-checkups.webp",
    imageAlt: "A bright dental treatment room with a teal dental chair beside a window.",
  },
  {
    id: "whitening",
    name: "Whiter teeth",
    description:
      "Professional whitening done safely in the clinic, with custom trays for top-ups at home. We match the shade to your teeth, not to a chart.",
    price: "from £310",
    amount: "£310",
    duration: "Usually 60 to 90 minutes",
    includes: [
      "A shade check and photos before you start",
      "A whitening session in the clinic",
      "Custom trays for top-ups at home",
    ],
    image: "images/t-whitening.webp",
    imageAlt: "A close-up of a natural smile with white teeth.",
  },
  {
    id: "fillings",
    name: "Fillings and crowns",
    description:
      "Tooth-coloured fillings and strong ceramic crowns, matched to the shade of your own teeth. We repair what is there and leave the rest alone.",
    price: "from £140",
    amount: "£140",
    duration: "Usually 30 to 60 minutes",
    includes: [
      "A tooth-coloured filling, shaped to your bite",
      "A ceramic crown matched to your own teeth",
      "A shade check before the crown is fitted",
    ],
    image: "images/t-crowns.webp",
    imageAlt: "A dentist points to a crown on a model of teeth with a dental probe.",
  },
  {
    id: "aligners",
    name: "Clear aligners",
    description:
      "Straighten your teeth without metal braces. A digital scan shows the result before you start, and we check your progress at each stage.",
    price: "from £1,950",
    amount: "£1,950",
    duration: "Usually 6 to 12 months",
    includes: [
      "A digital scan and a 3D preview of the result",
      "Your full set of clear aligners",
      "A progress check at each stage",
    ],
    image: "images/t-aligners.webp",
    imageAlt: "A woman fits a clear aligner over her upper teeth.",
  },
  {
    id: "implants",
    name: "Implants",
    description:
      "A missing tooth, replaced. Planned in 3D and placed by a dentist who does this every week, with the crown included in the plan.",
    price: "from £2,290",
    amount: "£2,290",
    duration: "Usually 3 to 6 months, start to finish",
    includes: [
      "A 3D scan and a written implant plan",
      "The implant, placed by an experienced dentist",
      "The crown, included in the plan",
    ],
    image: "images/t-implants.webp",
    imageAlt: "A gloved hand holds a dental implant with its crown.",
  },
  {
    id: "emergency",
    name: "Emergency visits",
    description:
      "Toothache, a chipped tooth or a lost crown. Call us first and we will fit you in the same day when we can.",
    price: "from £85",
    amount: "£85",
    duration: "Usually 20 to 40 minutes",
    includes: [
      "An assessment on the same day when we can",
      "Pain relief and a temporary repair",
      "A clear plan for the next step",
    ],
    image: "images/t-emergency.webp",
    imageAlt: "A dentist treats a patient under a bright examination lamp.",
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

export const NAV_ITEMS = [
  { href: "#treatments", label: "Treatments" },
  { href: "#prices", label: "Prices" },
  { href: "#visit", label: "Your visit" },
  { href: "#book", label: "Book an appointment" },
];
