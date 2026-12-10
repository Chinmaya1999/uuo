import type { Venture } from "@/types";

export const ventures: Venture[] = [
  {
    slug: "napeazy",
    name: "napEazy",
    tagline: "Ergonomic wellness & travel products",
    short: "Ergonomic pillows, bags and travel accessories designed around how people sit, travel and work.",
    long: "napEazy is UUO's consumer product business. Its range is built around ergonomic wellness: a 3-in-1 pillow for neck, back and lumbar support, the PackEazy everyday bag, and smart wallets and covers for travel.",
    url: "https://napeazy.com",
    accent: "#F28C24",
    logo: "/logos/napeazy.png",
    logoWidth: 380,
    logoHeight: 136,
    does: [
      "3-in-1 wellness pillow for neck, back and lumbar support",
      "PackEazy everyday bag for travellers",
      "Smart RFID wallets and mobile & passport covers",
      "Corporate gifting orders",
    ],
    audience: "Consumers, frequent travellers, offices and gifting teams",
    image: "/images/napeazy-yoga.jpg",
    imageAlt: "A woman stretching on a yoga mat with a napEazy support pillow",
    focus: "63% 50%",
    gallery: ["/images/napeazy-office.jpg", "/images/napeazy-combo.jpg", "/images/napeazy-packeazy.jpg"],
    contact: { phone: "+91 89719 81123" },
  },
  {
    slug: "bulkbuyers",
    name: "BulkBuyers",
    tagline: "Global sourcing & manufacturing",
    short: "An international sourcing and manufacturing business for brands, with a focus on fashion and lifestyle products.",
    long: "BulkBuyers is UUO's B2B business. It connects brands with sourcing, product development and manufacturing partners, and supports production, quality control and shipment, with a focus on fashion and lifestyle products.",
    url: "https://bulkbuyers.in",
    accent: "#8E3A9B",
    logo: "/logos/bulkbuyers.png",
    logoWidth: 1024,
    logoHeight: 293,
    does: [
      "Product design and development",
      "Raw-material and vendor sourcing",
      "Manufacturing",
      "Quality control and shipment",
    ],
    audience: "Brands and businesses sourcing internationally",
    image: "/images/bulkbuyers-packing.jpg",
    imageAlt: "Apparel and footwear being packed for shipment",
    gallery: ["/images/bulkbuyers-flatlay.jpg"],
  },
  {
    slug: "adihuman",
    name: "Adihuman",
    tagline: "Personalized merchandise & corporate gifting",
    short: "Customized apparel, personalized products and corporate gifting for individuals and organizations, based in Bangalore.",
    long: "Adihuman is UUO's personalization and gifting business. It turns designs and brands into customized products such as apparel, drinkware and accessories, for individual customers and corporate teams.",
    url: "https://adihuman.com",
    accent: "#E0A800",
    logo: "/logos/adihuman.png",
    logoWidth: 400,
    logoHeight: 400,
    logoOnDark: true,
    does: [
      "Customized T-shirts, hoodies and caps",
      "Personalized drinkware, wallets and accessories",
      "Corporate gifting and employee kits",
      "Awards and recognition products",
    ],
    audience: "Individuals, teams and corporate customers",
    image: "/images/adihuman-print.jpg",
    imageAlt: "A custom-printed T-shirt design, the heat-press process and a model wearing the finished shirt",
    gallery: [],
    contact: {
      phone: "+91 82968 10381",
      address: "Adhiuman Innovation Studio, Shop No. 8, Shri Balaji, KKR Complex, 1st Floor, Opposite SCT College, Kaggadasapura, Bangalore 560075",
    },
  },
];

export const getVenture = (slug: string) => ventures.find((v) => v.slug === slug);

/** Real products from napeazy.com (names and photos as published there). */
export const featuredProducts = [
  { name: "napEazy Wellness Pillow", note: "3-in-1 support for neck, back and lumbar", image: "/images/product-pillow.jpg", href: "https://napeazy.com/products/napeazy-wellness-pillow-3-in-1-pillow-for-neck-back-lumbar-support" },
  { name: "PackEazy Everyday Bag", note: "Everyday bag for the modern traveller", image: "/images/product-packeazy-bag.jpg", href: "https://napeazy.com/products/packeazy-everyday-bag-for-the-modern-traveler" },
  { name: "Traveller's Combo", note: "Wellness pillow and PackEazy together", image: "/images/product-combo.jpg", href: "https://napeazy.com/products/napeazy-wellness-pillow-and-packeazy-travelers-combo" },
  { name: "Smart RFID Blocker Wallet", note: "Wallet with RFID protection", image: "/images/product-rfid-wallet.jpg", href: "https://napeazy.com/products/smart-rfid-blocker-wallet" },
  { name: "Smart Mobile & Passport Cover", note: "Phone and passport in one cover", image: "/images/product-passport-cover.jpg", href: "https://napeazy.com/products/smart-mobile-passport-cover" },
  { name: "Wellness Pillow Cover", note: "Replacement cover for the pillow", image: "/images/product-pillow-cover.jpg", href: "https://napeazy.com/products/napeazy-wellness-pillow-cover" },
];
