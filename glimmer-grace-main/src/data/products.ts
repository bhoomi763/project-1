import necklace from "@/assets/product-necklace.jpg";
import earrings from "@/assets/product-earrings.jpg";
import ring from "@/assets/product-ring.jpg";
import bracelet from "@/assets/product-bracelet.jpg";
import pearl from "@/assets/product-pearl.jpg";
import pendant from "@/assets/product-pendant.jpg";
import stack from "@/assets/product-stack.jpg";
import anklet from "@/assets/product-anklet.jpg";

export type Category = "Necklaces" | "Earrings" | "Rings" | "Bracelets";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  images: string[];
  description: string;
  details: string[];
  featured?: boolean;
}

export const categories: Category[] = ["Necklaces", "Earrings", "Rings", "Bracelets"];

export const products: Product[] = [
  {
    id: "aurora-pendant",
    name: "Aurora Pendant",
    price: 285,
    category: "Necklaces",
    images: [necklace, pendant],
    description: "A delicate solid gold chain with a single brilliant stone. Designed to be worn every day, refined enough for every evening.",
    details: ["14k recycled gold", "Adjustable 16–18 in", "Lab-grown diamond, 0.05 ct"],
    featured: true,
  },
  {
    id: "halo-hoops",
    name: "Halo Hoops",
    price: 220,
    category: "Earrings",
    images: [earrings],
    description: "Whisper-thin hoops with a polished gold finish. The quiet essential that completes everything.",
    details: ["14k recycled gold", "20mm diameter", "Hypoallergenic posts"],
    featured: true,
  },
  {
    id: "solitaire-ring",
    name: "Solitaire Ring",
    price: 480,
    category: "Rings",
    images: [ring],
    description: "An impossibly fine band with a single solitaire. The most personal piece in the collection.",
    details: ["14k recycled gold", "Lab-grown diamond, 0.10 ct", "Available in sizes 4–9"],
    featured: true,
  },
  {
    id: "rope-bracelet",
    name: "Rope Bracelet",
    price: 195,
    category: "Bracelets",
    images: [bracelet],
    description: "A softly woven gold rope that traces the wrist with quiet warmth.",
    details: ["18k gold vermeil", "Adjustable 6.5–7.5 in", "Lobster clasp"],
    featured: true,
  },
  {
    id: "pearl-drops",
    name: "Pearl Drop Earrings",
    price: 165,
    category: "Earrings",
    images: [pearl],
    description: "Freshwater pearls suspended from gold-fill hooks. A timeless silhouette, made modern by restraint.",
    details: ["Freshwater baroque pearl", "14k gold-fill hook", "30mm drop"],
  },
  {
    id: "disc-necklace",
    name: "Disc Necklace",
    price: 175,
    category: "Necklaces",
    images: [pendant],
    description: "A brushed gold disc on a fine cable chain. Engravable, collectible, yours.",
    details: ["14k gold-fill", "16 in chain", "Optional engraving"],
  },
  {
    id: "stacking-band",
    name: "Stacking Band",
    price: 95,
    category: "Rings",
    images: [stack],
    description: "The thinnest band, made to layer. Wear one, or wear all five.",
    details: ["14k gold-fill", "1mm width", "Sizes 4–9"],
  },
  {
    id: "etoile-anklet",
    name: "Étoile Anklet",
    price: 140,
    category: "Bracelets",
    images: [anklet],
    description: "A barely-there chain anchored by a single golden star.",
    details: ["14k gold-fill", "Adjustable 9–10 in", "Star charm 6mm"],
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
