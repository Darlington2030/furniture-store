import sofa1 from "@/assets/products/sofa-1.jpg";
import bed1 from "@/assets/products/bed-1.jpg";
import dining1 from "@/assets/products/dining-1.jpg";
import office1 from "@/assets/products/office-1.jpg";
import cabinet1 from "@/assets/products/cabinet-1.jpg";
import outdoor1 from "@/assets/products/outdoor-1.jpg";

export type Category =
  | "sofas"
  | "beds"
  | "dining-tables"
  | "office-furniture"
  | "cabinets-storage"
  | "outdoor-furniture";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  images: string[];
  colors: string[];
  material: string;
  inStock: boolean;
  rating: number;
  reviews: number;
  deliveryDays: number;
  isNew: boolean;
  isFeatured: boolean;
}

export const categories: { id: Category; label: string; image: string }[] = [
  { id: "sofas", label: "Sofas", image: sofa1 },
  { id: "beds", label: "Beds", image: bed1 },
  { id: "dining-tables", label: "Dining Tables", image: dining1 },
  { id: "office-furniture", label: "Office Furniture", image: office1 },
  { id: "cabinets-storage", label: "Cabinets & Storage", image: cabinet1 },
  { id: "outdoor-furniture", label: "Outdoor Furniture", image: outdoor1 },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Nairobi Leather Sofa",
    description:
      "Handcrafted premium leather sofa with solid mahogany frame. Perfect for modern Kenyan living rooms. Features deep cushioning and elegant stitching details.",
    price: 89000,
    category: "sofas",
    image: sofa1,
    images: [sofa1],
    colors: ["Brown", "Tan", "Black"],
    material: "Genuine Leather & Mahogany",
    inStock: true,
    rating: 4.8,
    reviews: 124,
    deliveryDays: 5,
    isNew: false,
    isFeatured: true,
  },
  {
    id: "2",
    name: "Serengeti King Bed",
    description:
      "Stunning solid wood king-size bed frame with an elegant headboard. Crafted from sustainably sourced Kenyan hardwood with a natural oil finish.",
    price: 75000,
    category: "beds",
    image: bed1,
    images: [bed1],
    colors: ["Natural Oak", "Walnut", "Honey"],
    material: "Solid Hardwood",
    inStock: true,
    rating: 4.9,
    reviews: 89,
    deliveryDays: 7,
    isNew: true,
    isFeatured: true,
  },
  {
    id: "3",
    name: "Mombasa Dining Set",
    description:
      "Exquisite 6-seater dining table with sculptural cross-base design. Includes six upholstered dining chairs with comfortable cushions.",
    price: 120000,
    category: "dining-tables",
    image: dining1,
    images: [dining1],
    colors: ["Natural", "Dark Walnut"],
    material: "Solid Oak Wood",
    inStock: true,
    rating: 4.7,
    reviews: 56,
    deliveryDays: 10,
    isNew: false,
    isFeatured: true,
  },
  {
    id: "4",
    name: "Executive Office Desk",
    description:
      "Modern executive desk with built-in cable management and spacious work surface. Features solid wood top with sturdy metal legs.",
    price: 45000,
    category: "office-furniture",
    image: office1,
    images: [office1],
    colors: ["Natural", "Black"],
    material: "Wood & Metal",
    inStock: true,
    rating: 4.6,
    reviews: 42,
    deliveryDays: 4,
    isNew: true,
    isFeatured: false,
  },
  {
    id: "5",
    name: "Heritage Storage Cabinet",
    description:
      "Beautifully crafted storage cabinet with multiple compartments. Features solid wood construction with soft-close doors and adjustable shelves.",
    price: 38000,
    category: "cabinets-storage",
    image: cabinet1,
    images: [cabinet1],
    colors: ["Light Oak", "Natural"],
    material: "Solid Wood",
    inStock: true,
    rating: 4.5,
    reviews: 33,
    deliveryDays: 5,
    isNew: false,
    isFeatured: false,
  },
  {
    id: "6",
    name: "Safari Garden Set",
    description:
      "Classic outdoor dining set with four Adirondack-style chairs and a matching table. Weather-resistant hardwood with a rich natural finish.",
    price: 65000,
    category: "outdoor-furniture",
    image: outdoor1,
    images: [outdoor1],
    colors: ["Redwood", "Natural"],
    material: "Weather-Resistant Hardwood",
    inStock: true,
    rating: 4.7,
    reviews: 28,
    deliveryDays: 7,
    isNew: true,
    isFeatured: true,
  },
  {
    id: "7",
    name: "Kisumu 3-Seater Sofa",
    description:
      "Contemporary fabric sofa with plush cushions and solid wood legs. Designed for comfort and style in modern Kenyan homes.",
    price: 52000,
    category: "sofas",
    image: sofa1,
    images: [sofa1],
    colors: ["Grey", "Beige", "Navy"],
    material: "Premium Fabric & Wood",
    inStock: true,
    rating: 4.4,
    reviews: 67,
    deliveryDays: 4,
    isNew: false,
    isFeatured: false,
  },
  {
    id: "8",
    name: "Lamu Queen Bed",
    description:
      "Elegant queen-size platform bed with a minimalist design. Features a low-profile frame with built-in nightstands.",
    price: 58000,
    category: "beds",
    image: bed1,
    images: [bed1],
    colors: ["Walnut", "Natural"],
    material: "Engineered Wood & Veneer",
    inStock: false,
    rating: 4.3,
    reviews: 41,
    deliveryDays: 14,
    isNew: false,
    isFeatured: false,
  },
  {
    id: "9",
    name: "Nakuru Round Dining Table",
    description:
      "Beautiful round dining table seating 4. Perfect for smaller dining spaces with its compact yet elegant design.",
    price: 42000,
    category: "dining-tables",
    image: dining1,
    images: [dining1],
    colors: ["Dark Oak", "Light Oak"],
    material: "Solid Oak",
    inStock: true,
    rating: 4.6,
    reviews: 38,
    deliveryDays: 6,
    isNew: true,
    isFeatured: false,
  },
  {
    id: "10",
    name: "Maasai Bookshelf",
    description:
      "Tall open bookshelf with a unique ladder design. Six spacious shelves for books, décor, and storage.",
    price: 28000,
    category: "cabinets-storage",
    image: cabinet1,
    images: [cabinet1],
    colors: ["Natural", "Dark Walnut"],
    material: "Solid Pine Wood",
    inStock: true,
    rating: 4.8,
    reviews: 52,
    deliveryDays: 3,
    isNew: false,
    isFeatured: true,
  },
  {
    id: "11",
    name: "Diani Beach Lounger",
    description:
      "Foldable outdoor lounger crafted from weather-resistant teak. Perfect for patios, balconies, and gardens.",
    price: 22000,
    category: "outdoor-furniture",
    image: outdoor1,
    images: [outdoor1],
    colors: ["Natural Teak"],
    material: "Teak Wood",
    inStock: true,
    rating: 4.5,
    reviews: 19,
    deliveryDays: 4,
    isNew: false,
    isFeatured: false,
  },
  {
    id: "12",
    name: "Kilimani Standing Desk",
    description:
      "Height-adjustable standing desk with smooth crank mechanism. Features a spacious bamboo top with rounded edges.",
    price: 35000,
    category: "office-furniture",
    image: office1,
    images: [office1],
    colors: ["Bamboo Natural", "White"],
    material: "Bamboo & Steel",
    inStock: true,
    rating: 4.7,
    reviews: 31,
    deliveryDays: 5,
    isNew: true,
    isFeatured: true,
  },
];

export const getProductById = (id: string) => products.find((p) => p.id === id);

export const getProductsByCategory = (category: Category) =>
  products.filter((p) => p.category === category);

export const getFeaturedProducts = () => products.filter((p) => p.isFeatured);

export const formatPrice = (price: number) =>
  `KSh ${price.toLocaleString("en-KE")}`;
