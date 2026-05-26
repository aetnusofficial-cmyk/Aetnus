export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: string;
  price: number;
  currency: string;
  badge: string;
  compatibility: string[];
  specs: { label: string; value: string }[];
  features: { title: string; desc: string; icon: string }[];
  description: string;
  heroDesc: string;
  dimensions: string;
  images: string[];
}

export const products: Product[] = [
  {
    id: "graphene-235",
    slug: "graphene-build-surface-235",
    name: "Graphene Build Surface — 235×235mm",
    shortName: "Graphene 235",
    category: "3D Printing",
    price: 49.99,
    currency: "USD",
    badge: "Best Seller",
    compatibility: ["Creality K1", "Creality K1C", "Creality K1 Max"],
    dimensions: "235 × 235 mm",
    heroDesc:
      "Far-infrared graphene heated bed with crystal diamond coating. Drop-in replacement for Creality K1 series — no firmware changes needed.",
    description:
      "The Aetnus Graphene Build Surface 235 is an integrated heated bed that replaces the traditional aluminum + PEI + heater pad stack with a single, precision-engineered glass panel. Powered by graphene far-infrared technology, it heats to 60°C in just 63 seconds with ±2% power tolerance and maintains temperature uniformity within 5°C across the entire surface.",
    specs: [
      { label: "Size", value: "235 × 235 mm" },
      { label: "Voltage", value: "AC/DC 23.5V" },
      { label: "Power", value: "275W (±2%)" },
      { label: "Resistance", value: "2.0–2.5 Ω" },
      { label: "Max Temp", value: "150°C" },
      { label: "Heat to 60°C", value: "63 seconds" },
      { label: "Heat to 100°C", value: "157 seconds" },
      { label: "Temp Uniformity (60°C)", value: "< 5°C" },
      { label: "Lifespan", value: "20,000+ hours" },
      { label: "Drop Test", value: "50g @ 50cm — No damage" },
    ],
    features: [
      {
        title: "Far-Infrared Heating",
        desc: "Graphene-based far-infrared radiation delivers uniform heat across the entire build surface. No hot spots, no warping.",
        icon: "heat",
      },
      {
        title: "Crystal Diamond Coating",
        desc: "Proprietary nano-coating ensures PLA/ABS/PETG/TPU adhesion during printing and effortless release after cooling.",
        icon: "diamond",
      },
      {
        title: "Integrated Design",
        desc: "Replaces the traditional 4-layer stack (aluminum + heater + PEI + magnet) with a single precision panel. Simpler, lighter, better.",
        icon: "layers",
      },
      {
        title: "Drop-In Installation",
        desc: "No firmware changes required. Swap the panel, reconnect 2 terminals, run auto-leveling — done in 10 minutes.",
        icon: "plug",
      },
    ],
    images: [],
  },
  {
    id: "graphene-257",
    slug: "graphene-build-surface-257",
    name: "Graphene Build Surface — 257×257mm",
    shortName: "Graphene 257",
    category: "3D Printing",
    price: 59.99,
    currency: "USD",
    badge: "New",
    compatibility: ["Bambu Lab P1S", "Bambu Lab P1P", "Bambu Lab X1C"],
    dimensions: "257 × 257 mm",
    heroDesc:
      "Engineered specifically for Bambu Lab printers. Integrated graphene heating with pre-soldered harness — the ultimate build surface upgrade.",
    description:
      "The Aetnus Graphene Build Surface 257 brings far-infrared heating technology to the Bambu Lab ecosystem. Designed as a complete drop-in replacement, it includes a pre-soldered wiring harness and uses the original spring-mount system for seamless installation. The crystal diamond coating surface supports PLA, ABS, PETG, TPU, and more.",
    specs: [
      { label: "Size", value: "257 × 257 mm" },
      { label: "Voltage", value: "AC/DC 23.5V" },
      { label: "Power", value: "300W (±2%)" },
      { label: "Resistance", value: "2.0–2.5 Ω" },
      { label: "Max Temp", value: "150°C" },
      { label: "Heat to 60°C", value: "63 seconds" },
      { label: "Heat to 100°C", value: "157 seconds" },
      { label: "Temp Uniformity (60°C)", value: "< 5°C" },
      { label: "Lifespan", value: "20,000+ hours" },
      { label: "Drop Test", value: "50g @ 50cm — No damage" },
    ],
    features: [
      {
        title: "Far-Infrared Heating",
        desc: "Graphene far-infrared technology delivers heat 3× more evenly than traditional aluminum beds, eliminating first-layer failures.",
        icon: "heat",
      },
      {
        title: "Crystal Diamond Coating",
        desc: "Print with PLA, ABS, PETG, and TPU with confidence. Models self-release as the bed cools — no scraping needed.",
        icon: "diamond",
      },
      {
        title: "Spring-Mount Compatible",
        desc: "Uses the original Bambu Lab spring-mount system. Transfer your existing springs and screws — perfect fit guaranteed.",
        icon: "layers",
      },
      {
        title: "Pre-Soldered Harness",
        desc: "All wiring comes pre-soldered and tested. Simply reconnect the terminal block and ground wire — 15-minute installation.",
        icon: "plug",
      },
    ],
    images: [],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
