// ============================================================
//  constants/content.ts — S N Timber Stores
//  Single source of truth for all text & image paths.
// ============================================================

export const COMPANY = {
  name:    "S N Timber Stores",
  tagline: "Crafted from Nature",
  slogan:  "Where the forest meets the future.",
  founded: 2026,
  email:   "sntimberstores@gmail.com",
  phone:   "011 2775566",
  address: {
    street: "442/4",
    city:   "Kalalgoda",
    state:  "Thalawathugoda",
    zip:    "10116",
  },
  hours: [
    { days: "Mon – Sat", time: "8:00 AM – 5:00 PM" },
    { days: "Sunday",  time: "8:30 AM – 5:00 PM" },
    { days: "Poya Days",    time: "Closed" },
  ],
  social: {
    facebook:  "https://facebook.com/sntimberstores",
    instagram: "https://instagram.com/sntimberstores",
    linkedin:  "https://linkedin.com/company/sntimberstores",
  },
  mapEmbedUrl:
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d598.182115805761!2d79.94115679152932!3d6.869335138962222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2516f9bc42b0d%3A0x5075576af895b5f0!2sS%20N%20Timber%20Stores!5e0!3m2!1sen!2slk!4v1779866688613!5m2!1sen!2slk"
};

export const HERO_CYCLES = [
  {
    title:    "S N\nTimber Stores",
    subtitle: "Premium Local/Imported Hardwoods",
  },
  {
    title:    "Crafted\nfrom Nature",
    subtitle: `"${COMPANY.slogan}"`,
  },
  {
    title:    "Built to\nLast Forever",
    subtitle: "Quality you can touch. Character you can see.",
  },
];

export const STATS = [
  { value: "35+",    label: "Years of Excellence"   },
  { value: "2,400+", label: "Projects Completed"    },
  { value: "12",     label: "Wood Species"           },
  { value: "98%",    label: "Client Satisfaction"   },
];

export type ProductTag = "Hardwood" | "Softwood" | "Exotic" | "Finished";

export interface Product {
  id:       string;
  category: string;
  tag:      ProductTag;
  name:     string;
  desc:     string;
  price:    string;
  image:    string;
  alt:      string;
}

export const PRODUCTS: Product[] = [
  {
    id:       "oak",
    category: "Raw Timber",
    tag:      "Hardwood",
    name:     "European Oak",
    desc:     "Celebrated for its striking grain patterns and remarkable durability. Ideal for structural beams, flooring, and premium furniture.",
    price:    "From $28/BF",
    image:    "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=75",
    alt:      "European Oak timber planks",
  },
  {
    id:       "pine",
    category: "Raw Timber",
    tag:      "Softwood",
    name:     "Scots Pine",
    desc:     "A versatile, lightweight softwood with a warm golden tone. Preferred for construction framing, cladding, and interior panelling.",
    price:    "From $14/BF",
    image:    "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=600&q=75",
    alt:      "Scots Pine lumber stacked in yard",
  },
  {
    id:       "teak",
    category: "Raw Timber",
    tag:      "Exotic",
    name:     "Golden Teak",
    desc:     "Naturally oily and weather-resistant — the gold standard for outdoor furniture, marine decking, and high-end joinery.",
    price:    "From $56/BF",
    image:    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=75",
    alt:      "Golden Teak boards close-up",
  },
  {
    id:       "doors",
    category: "Finished Goods",
    tag:      "Finished",
    name:     "Artisan Doors",
    desc:     "Bespoke solid-wood doors crafted to order. Available in a range of profiles, finishes, and hardware options to suit any architecture.",
    price:    "From $480/unit",
    image:    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75",
    alt:      "Handcrafted timber door",
  },
  {
    id:       "cupboards",
    category: "Finished Goods",
    tag:      "Finished",
    name:     "Pantry Cupboards",
    desc:     "Handcrafted kitchen cabinetry and pantry storage with dovetail joinery. Combines timeless aesthetics with maximum functionality.",
    price:    "From $1,200/set",
    image:    "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=75",
    alt:      "Wooden pantry cupboard in kitchen",
  },
  {
    id:       "tables",
    category: "Finished Goods",
    tag:      "Finished",
    name:     "Live-Edge Tables",
    desc:     "Statement dining and conference tables made from single-slab hardwoods. Each piece is unique — a work of art and function combined.",
    price:    "From $2,400/table",
    image:    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=75",
    alt:      "Live-edge dining table in natural wood",
  },
];

export const ABOUT = {
  founded:   1987,
  intro:     "Since 1987, NorthWood Timber Co. has been sourcing, milling, and crafting premium wood products with an unwavering commitment to quality, sustainability, and the communities we serve.",
  body:      "Our sawmill operates with FSC-certified supply chains, modern kiln-drying facilities, and a master craftsmen team whose combined experience spans over 200 years. Every plank that leaves our yard tells a story.",
  images: {
    main: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=75",
    sm1:  "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=75",
    sm2:  "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=400&q=75",
  },
  values: [
    {
      icon:  "🌱",
      title: "Sustainable Sourcing",
      desc:  "Every tree we harvest is replaced. We work only with FSC-certified forests and responsible logging partners.",
    },
    {
      icon:  "🔨",
      title: "Master Craftsmanship",
      desc:  "Our joiners and millwrights bring decades of experience to every piece — from rough sawn to finished product.",
    },
    {
      icon:  "🤝",
      title: "Long-Term Partnership",
      desc:  "We build lasting relationships with builders, architects, and homeowners — not just transactions.",
    },
  ],
};

export interface Employee {
  id:     string;
  name:   string;
  role:   string;
  bio:    string;
  tags:   string[];
  photos: { src: string; alt: string }[];
}

export const TEAM: Employee[] = [
  {
    id:   "robert",
    name: "Robert J. Hargrove",
    role: "Master Miller & Founder",
    bio:  "Robert founded NorthWood in 1987 after 12 years apprenticing at his father's sawmill in Vermont. He still walks the yard every morning, reading the grain in every slab before it moves to the planer. His encyclopaedic knowledge of wood species and timber grading has made NorthWood's quality standard legendary in the industry.",
    tags: ["Hardwood Grading", "Kiln Drying", "Forest Stewardship", "40+ yrs experience"],
    photos: [
      { src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=75", alt: "Robert at the sawmill" },
      { src: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=75", alt: "Robert measuring timber" },
      { src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=75", alt: "Robert in the yard" },
    ],
  },
  {
    id:   "elena",
    name: "Elena Vásquez",
    role: "Head of Joinery & Design",
    bio:  "A trained furniture designer from RISD with hands as skilled as her eye, Elena leads the bespoke furniture and joinery division. She believes wood is the most honest material — it shows its age beautifully and rewards patience. Under her direction, NorthWood's finished goods have been featured in Architectural Digest and several national award programmes.",
    tags: ["Furniture Design", "Dovetail Joinery", "Finishing & Staining", "Award-winning"],
    photos: [
      { src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=75", alt: "Elena in workshop" },
      { src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=75", alt: "Elena with table" },
      { src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=75", alt: "Elena designing" },
    ],
  },
  {
    id:   "marcus",
    name: "Marcus Lindqvist",
    role: "Sustainability & Procurement Lead",
    bio:  "Marcus ensures every log that enters our yard is traceable to a responsibly managed forest. He manages relationships with certified suppliers across Scandinavia, Central Europe, and Southeast Asia — balancing cost, quality, and ecological integrity. His work earned NorthWood the FSC Chain-of-Custody certification in 2019.",
    tags: ["FSC Certified", "Supply Chain", "Species Sourcing", "Eco Compliance"],
    photos: [
      { src: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=600&q=75", alt: "Marcus in the forest" },
      { src: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=75", alt: "Marcus with oak" },
      { src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=75", alt: "Marcus overseeing yard" },
    ],
  },
];

export const NAV_LINKS = [
  { label: "Products", href: "#products" },
  { label: "About",    href: "#about"    },
  { label: "Team",     href: "#team"     },
  { label: "Contact",  href: "#contact"  },
];

export const FOOTER_QUICK_LINKS = [
  { label: "Products & Services", href: "#products" },
  { label: "About S N Timber",     href: "#about"    },
  { label: "Our Team",            href: "#team"     },
  { label: "Contact Us",          href: "#contact"  },
];

export const FOOTER_PRODUCTS = PRODUCTS.map(p => ({ label: p.name, href: "#products" }));
