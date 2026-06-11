import mangosteen from "@/assets/product-mangosteen.jpg";
import melon from "@/assets/product-japanese-melon.jpg";
import avocado from "@/assets/product-avocado.jpg";
import almonds from "@/assets/product-almonds.jpg";
import pitaya from "@/assets/product-pitaya.jpg";
import mangosteenBulk from "@/assets/product-mangosteen-bulk.jpg";
import dates from "@/assets/product-dates.jpg";
import grandHamper from "@/assets/product-grand-hamper.jpg";
import passion from "@/assets/product-passion.jpg";
import canary from "@/assets/product-canary-melon.jpg";

import hamperRoyal from "@/assets/hamper-royal.jpg";
import hamperExecutive from "@/assets/hamper-executive.jpg";
import hamperFestive from "@/assets/hamper-festive.jpg";
import hamperWedding from "@/assets/hamper-wedding.jpg";
import hamperBaby from "@/assets/hamper-baby.jpg";
import hamperValentine from "@/assets/hamper-valentine.jpg";
import hamperHouse from "@/assets/hamper-housewarming.jpg";

export type ProductBadge = "RARE IMPORT" | "PREMIUM" | "BEST SELLER" | "GIFT SELECTION" | "NEW" | null;

export interface Product {
  slug: string;
  name: string;
  category: string;
  subLabel: string;
  origin: string;
  price: number;
  unit: string;
  image: string;
  badge?: ProductBadge;
  description: string;
}

export const products: Product[] = [
  {
    slug: "mangosteen-thailand",
    name: "Mangosteen (Thailand)",
    category: "Imported Fruits",
    subLabel: "FRUITS • IMPORTED",
    origin: "FROM THAILAND",
    price: 450,
    unit: "kg",
    image: mangosteen,
    badge: "RARE IMPORT",
    description:
      "The 'queen of fruits' — hand-picked from the misty highlands of Chanthaburi. Sweet, floral, and lavishly juicy.",
  },
  {
    slug: "japanese-melon",
    name: "Japanese Melon (Japan)",
    category: "Imported Fruits",
    subLabel: "FRUITS • ARTISAN",
    origin: "FROM JAPAN",
    price: 1200,
    unit: "piece",
    image: melon,
    badge: "PREMIUM",
    description:
      "Experience the peak of horticultural excellence. Our Japanese melons are hand-tended, ensuring a perfect balance of intense sweetness and velvety texture. Ultra-sweet, rich in vitamins, and promotes deep cellular hydration.",
  },
  {
    slug: "hass-avocados-mexico",
    name: "Hass Avocados (Mexico)",
    category: "Exotic Vegetables",
    subLabel: "VEGETABLES • FRESH",
    origin: "FROM MEXICO",
    price: 320,
    unit: "kg",
    image: avocado,
    badge: null,
    description:
      "Creamy, buttery Hass avocados sourced from Michoacán's volcanic highlands. Ripened to perfection for the discerning palate.",
  },
  {
    slug: "iranian-mamra-almonds",
    name: "Iranian Mamra Almonds",
    category: "Premium Dry Fruits",
    subLabel: "DRY FRUITS • PANTRY",
    origin: "FROM IRAN",
    price: 1200,
    unit: "kg",
    image: almonds,
    badge: "BEST SELLER",
    description:
      "The rarest variety of almond — slow-cured under Persian sun. Buttery, oil-rich, and prized by master chefs worldwide.",
  },
  {
    slug: "pink-pitaya-vietnam",
    name: "Pink Pitaya (Vietnam)",
    category: "Imported Fruits",
    subLabel: "FRUITS • SEASONAL",
    origin: "FROM VIETNAM",
    price: 380,
    unit: "kg",
    image: pitaya,
    badge: null,
    description:
      "Vibrant dragon fruit hand-harvested from the Mekong Delta. Refreshing, lightly sweet, and loaded with antioxidants.",
  },
  {
    slug: "purple-mangosteen-bulk",
    name: "Purple Mangosteen Bulk",
    category: "Imported Fruits",
    subLabel: "FRUITS • IMPORTED",
    origin: "FROM THAILAND",
    price: 850,
    unit: "2kg",
    image: mangosteenBulk,
    badge: null,
    description: "Bulk seasonal pack for connoisseurs and luxury venues.",
  },
  {
    slug: "medjool-dates-jordan",
    name: "Medjool Dates (Jordan)",
    category: "Premium Dry Fruits",
    subLabel: "PANTRY • SWEET",
    origin: "FROM JORDAN",
    price: 950,
    unit: "500g",
    image: dates,
    badge: null,
    description: "Plump, caramel-rich Medjool dates from the Jordan Valley. The crown jewel of the pantry.",
  },
  {
    slug: "exofresh-grand-hamper",
    name: "ExoFresh Grand Hamper",
    category: "Luxury Hampers",
    subLabel: "LUXURY HAMPERS",
    origin: "CURATED",
    price: 4500,
    unit: "unit",
    image: grandHamper,
    badge: "GIFT SELECTION",
    description: "Our signature gifting basket: seasonal exotic fruits paired with artisanal preserves and rare nuts.",
  },
  {
    slug: "purple-passion-fruit",
    name: "Purple Passion Fruit",
    category: "Imported Fruits",
    subLabel: "TROPICAL",
    origin: "FROM COLOMBIA",
    price: 180,
    unit: "kg",
    image: passion,
    badge: null,
    description: "Aromatic, tangy passion fruit harvested at perfect ripeness.",
  },
  {
    slug: "canary-melon-japan",
    name: "Crown Melon (Japan)",
    category: "Imported Fruits",
    subLabel: "FRUITS • ARTISAN",
    origin: "FROM JAPAN",
    price: 1800,
    unit: "piece",
    image: canary,
    badge: null,
    description: "Sun-ripened Japanese crown melon — a luxury gifting staple.",
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const categories = [
  "All",
  "Imported Fruits",
  "Exotic Vegetables",
  "Premium Dry Fruits",
  "Luxury Hampers",
];

export interface Hamper {
  slug: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export const hampers: Hamper[] = [
  {
    slug: "wedding",
    name: "Wedding & Engagement",
    description: "A timeless selection for the beginning of a beautiful journey.",
    price: 249,
    image: hamperWedding,
  },
  {
    slug: "corporate",
    name: "Corporate Gifting",
    description: "Strengthen professional bonds with an imprint of botanical luxury.",
    price: 180,
    image: hamperExecutive,
  },
  {
    slug: "festive",
    name: "Festive Hampers",
    description: "Celebrating the spirit of the season with artisanal warmth.",
    price: 155,
    image: hamperFestive,
  },
  {
    slug: "baby-shower",
    name: "Baby Shower",
    description: "A gentle welcome for new beginnings, crafted with purity.",
    price: 125,
    image: hamperBaby,
  },
  {
    slug: "valentines",
    name: "Valentine's & Anniversary",
    description: "Capturing the essence of romance through curated indulgence.",
    price: 210,
    image: hamperValentine,
  },
  {
    slug: "housewarming",
    name: "Housewarming",
    description: "Transforming a house into a home with artisanal essentials.",
    price: 165,
    image: hamperHouse,
  },
];

export const homeHampers = [
  { ...hampers[2], name: "The Royal Heritage", description: "A selection of Indian Mamra almonds, Medjool dates and premium Japanese snacks.", image: hamperRoyal },
  { ...hampers[1], name: "Executive Elite", description: "Perfect for corporate partners, featuring artisanal cheeses, crackers and exotic fruits." },
  { ...hampers[2], name: "Festive Glow", description: "Celebrate with a bloom of color, includes 12 varieties of seasonal imported berries." },
];

export interface Client {
  monogram: string;
  name: string;
  category: string;
  id: string;
}

export const clients: Client[] = [
  { monogram: "OS", name: "OMAYA STAFF", category: "RESTAURANT", id: "#001" },
  { monogram: "MF", name: "MAYFAIR", category: "HOTEL", id: "#002" },
  { monogram: "LM", name: "LANDMARK", category: "RESTAURANT", id: "#003" },
  { monogram: "BV", name: "BON VIVEUR", category: "FINE DINING", id: "#004" },
  { monogram: "RL", name: "ROMEOLANE", category: "CAFE", id: "#005" },
  { monogram: "DB", name: "DIABLO", category: "RESTAURANT", id: "#006" },
  { monogram: "DR", name: "DEAR RBEE", category: "HOTEL", id: "#007" },
  { monogram: "AB", name: "ASIAN BISTRO", category: "RESTAURANT", id: "#008" },
  { monogram: "FT", name: "FTV", category: "HOTEL", id: "#009" },
  { monogram: "LR", name: "THE LIVING ROOM", category: "CAFE", id: "#010" },
  { monogram: "PS", name: "PAUSE", category: "CAFE", id: "#011" },
  { monogram: "LD", name: "LOD", category: "HOTEL", id: "#012" },
  { monogram: "UD", name: "UNDERDOGGS", category: "RESTAURANT", id: "#013" },
  { monogram: "CD", name: "CDH", category: "RESTAURANT", id: "#014" },
  { monogram: "JV", name: "JAMAVDA", category: "RESORT", id: "#015" },
  { monogram: "SS", name: "SUMAR SALT", category: "FINE DINING", id: "#016" },
  { monogram: "SH", name: "SHEETAL", category: "RETAIL", id: "#017" },
  { monogram: "LM", name: "LOD MEADOW", category: "HOTEL", id: "#018" },
  { monogram: "SA", name: "SATTVA", category: "RESTAURANT", id: "#019" },
  { monogram: "LD", name: "LEAFYDN", category: "RESTAURANT", id: "#020" },
  { monogram: "MM", name: "MR MAAGIPOINT", category: "FOOD COURT", id: "#021" },
  { monogram: "OS", name: "OMAYA SQUARE", category: "HOTEL", id: "#022" },
  { monogram: "GW", name: "GODWIT", category: "RESTAURANT", id: "#023" },
];