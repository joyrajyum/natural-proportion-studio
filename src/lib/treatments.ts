export const treatmentCategories = [
  "Injectables",
  "Skin & Pigment",
  "Laser & Minor",
  "Weight Support",
] as const;

export type TreatmentCategory = (typeof treatmentCategories)[number];
export type TreatmentFilter = "All" | TreatmentCategory;

export const treatmentFilters: readonly TreatmentFilter[] = ["All", ...treatmentCategories];

export type Treatment = {
  title: string;
  category: TreatmentCategory;
  summary: string;
  downtime: string;
};

export const treatments: readonly Treatment[] = [
  {
    title: "Botox",
    category: "Injectables",
    summary: "A personalized approach to fine lines and forehead movement.",
    downtime: "Downtime varies",
  },
  {
    title: "Dermal fillers",
    category: "Injectables",
    summary: "Discuss lip, chin, and non-surgical nose refinement options.",
    downtime: "Downtime varies",
  },
  {
    title: "Thread lifts",
    category: "Injectables",
    summary: "A consultation-led lift approach tailored to your goals.",
    downtime: "Downtime varies",
  },
  {
    title: "Lipo injections",
    category: "Injectables",
    summary: "An injectable option discussed after a suitability assessment.",
    downtime: "Downtime varies",
  },
  {
    title: "Hydrafacial",
    category: "Skin & Pigment",
    summary: "A facial treatment focused on cleansing, exfoliation, and hydration.",
    downtime: "Downtime varies",
  },
  {
    title: "Microneedling",
    category: "Skin & Pigment",
    summary: "A needle-based skin treatment planned around your skin goals.",
    downtime: "Downtime varies",
  },
  {
    title: "Chemical peels",
    category: "Skin & Pigment",
    summary: "Skin exfoliation considered for your individual concerns.",
    downtime: "Downtime varies",
  },
  {
    title: "Cosmelan",
    category: "Skin & Pigment",
    summary: "A pigment-focused treatment considered after your assessment.",
    downtime: "Downtime varies",
  },
  {
    title: "PRP therapy",
    category: "Skin & Pigment",
    summary: "Platelet-rich plasma therapy discussed after a consultation.",
    downtime: "Downtime varies",
  },
  {
    title: "HIFU tightening",
    category: "Skin & Pigment",
    summary: "Focused ultrasound treatment planned for your areas of concern.",
    downtime: "Downtime varies",
  },
  {
    title: "Melasma / scar care",
    category: "Skin & Pigment",
    summary: "A considered plan for melasma and scarring concerns.",
    downtime: "Downtime varies",
  },
  {
    title: "Carbon laser peel",
    category: "Laser & Minor",
    summary: "A laser-based skin treatment discussed around your goals.",
    downtime: "Downtime varies",
  },
  {
    title: "CO2 fractional resurfacing",
    category: "Laser & Minor",
    summary: "Fractional resurfacing planned around your skin assessment.",
    downtime: "Downtime varies",
  },
  {
    title: "Permanent hair reduction",
    category: "Laser & Minor",
    summary: "Laser sessions planned around your skin and hair profile.",
    downtime: "Downtime varies",
  },
  {
    title: "Tattoo removal",
    category: "Laser & Minor",
    summary: "Laser removal options considered for your tattoo and skin.",
    downtime: "Downtime varies",
  },
  {
    title: "Mole / skin tag removal",
    category: "Laser & Minor",
    summary: "Minor removal options discussed after a clinical assessment.",
    downtime: "Downtime varies",
  },
  {
    title: "Medically guided weight management",
    category: "Weight Support",
    summary: "Clinician-guided support with progress tracking.",
    downtime: "Downtime varies",
  },
];

export function filterTreatments(filter: TreatmentFilter): readonly Treatment[] {
  if (filter === "All") return treatments;
  return treatments.filter((treatment) => treatment.category === filter);
}