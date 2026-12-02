export type ProductCategory = "Traditional Sweets" | "Crispy Snacks";

export interface Product {
  id: string;
  name: string;
  teluguName: string;
  category: ProductCategory;
  price: number;
  weight: string;
  unit?: string;
  shortDescription: string;
  ingredients: string[];
  image: string;
  featured?: boolean;
  festiveSpecial?: boolean;
  badge?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "arisalu",
    name: "Arisalu",
    teluguName: "అరిసెలు",
    category: "Traditional Sweets",
    price: 400,
    weight: "1 kg",
    unit: "kg",
    shortDescription:
      "Sun-soaked rice flour & organic Godavari jaggery discs, slow-pressed to golden perfection and coated with toasted sesame seeds.",
    ingredients: ["Raw Rice Flour", "Organic Jaggery", "Groundnut Oil", "White Sesame", "Cardamom"],
    image: "/images/products/arisalu.jpg",
    featured: true,
    festiveSpecial: true,
    badge: "Signature Heritage",
  },
  {
    id: "ghee-arisalu",
    name: "Ghee Arisalu",
    teluguName: "నెయ్యి అరిసెలు",
    category: "Traditional Sweets",
    price: 650,
    weight: "1 kg",
    unit: "kg",
    shortDescription:
      "Rich festive rice flour & organic Godavari jaggery discs, slow-pressed in pure cow ghee and coated with toasted sesame seeds.",
    ingredients: ["Raw Rice Flour", "Organic Jaggery", "Pure Cow Ghee", "White Sesame", "Cardamom"],
    image: "/images/products/arisalu.jpg",
    festiveSpecial: true,
    badge: "Pure Cow Ghee",
  },
  {
    id: "boondi-laddu",
    name: "Boondi Laddu",
    teluguName: "బూందీ లడ్డు",
    category: "Traditional Sweets",
    price: 420,
    weight: "1 kg",
    unit: "kg",
    shortDescription:
      "Temple-style golden pearl boondi steeped in saffron cardamom syrup, studded with ghee-roasted cashews and plump raisins.",
    ingredients: ["Besan", "Pure Ghee", "Cashews", "Raisins", "Green Cardamom", "Saffron"],
    image: "/images/products/boondi-laddu.jpg",
    featured: true,
    festiveSpecial: true,
    badge: "Temple Classic",
  },
  {
    id: "mysore-pak",
    name: "Mysore Pak",
    teluguName: "మైసూర్ పాక్",
    category: "Traditional Sweets",
    price: 400,
    weight: "1 kg",
    unit: "kg",
    shortDescription:
      "Rich, melt-in-the-mouth golden gram flour fudge handcrafted in generous pure desi ghee with a delicate honeycomb crumb.",
    ingredients: ["Fine Gram Flour", "Pure Desi Ghee", "Cane Sugar", "Cardamom"],
    image: "/images/products/mysore-pak.jpg",
    featured: true,
    festiveSpecial: true,
    badge: "Pure Ghee",
  },
  {
    id: "bobbatlu",
    name: "Bobbatlu",
    teluguName: "బొబ్బట్లు",
    category: "Traditional Sweets",
    price: 11,
    weight: "1 Piece",
    unit: "piece",
    shortDescription:
      "Paper-thin golden flatbreads generously stuffed with aromatic chana dal & jaggery poornam, griddled in clarified butter.",
    ingredients: ["Chana Dal", "Organic Jaggery", "Wheat Flour", "Pure Ghee", "Nutmeg & Cardamom"],
    image: "/images/products/bobbatlu.jpg",
    featured: true,
    festiveSpecial: true,
    badge: "Festive Favorite",
  },
  {
    id: "kaja",
    name: "Kaja",
    teluguName: "మడత కాజా",
    category: "Traditional Sweets",
    price: 450,
    weight: "1 kg",
    unit: "kg",
    shortDescription:
      "Crisp multi-layered Godavari Madatha Kaja, fried to flaky golden perfection and dipped in light fragrant sugar glaze.",
    ingredients: ["Refined Flour", "Pure Ghee", "Sugar Syrup", "Cardamom Essence"],
    image: "/images/products/kaja.jpg",
    featured: true,
    festiveSpecial: true,
    badge: "Andhra Pride",
  },
  {
    id: "dry-fruits-laddu",
    name: "Dry Fruits Laddu",
    teluguName: "డ్రై ఫ్రూట్స్ లడ్డు",
    category: "Traditional Sweets",
    price: 850,
    weight: "1 kg",
    unit: "kg",
    shortDescription:
      "Wholesome, naturally sweetened energy spheres packed with roasted almonds, pistachios, cashews, figs, and Medjool dates.",
    ingredients: ["Dates", "Almonds", "Cashews", "Pistachios", "Figs", "Pure Ghee"],
    image: "/images/products/dry-fruits-laddu.jpg",
    festiveSpecial: true,
    badge: "No Added Sugar",
  },
  {
    id: "coconut-laddu",
    name: "Coconut Laddu",
    teluguName: "కొబ్బరి లడ్డు",
    category: "Traditional Sweets",
    price: 420,
    weight: "1 kg",
    unit: "kg",
    shortDescription:
      "Freshly grated tender coconut slow-simmered with organic jaggery and fragrant elaichi for a soft, juicy bite.",
    ingredients: ["Fresh Grated Coconut", "Jaggery / Cane Sugar", "Cardamom", "Ghee"],
    image: "/images/products/coconut-laddu.jpg",
  },
  {
    id: "jangri",
    name: "Jangri",
    teluguName: "జాంగ్రీ",
    category: "Traditional Sweets",
    price: 240,
    weight: "500g Pack",
    shortDescription:
      "Vibrant hand-piped urad dal floral spirals fried crisp in pure ghee and soaked in warm saffron-infused syrup.",
    ingredients: ["Black Gram (Urad Dal)", "Pure Ghee", "Sugar", "Saffron", "Cardamom"],
    image: "/images/products/jangri.jpg",
    festiveSpecial: true,
  },
  {
    id: "badusha",
    name: "Badusha",
    teluguName: "బాదుషా",
    category: "Traditional Sweets",
    price: 250,
    weight: "500g Pack",
    shortDescription:
      "Tender, flaky layered pastry rings glazed with delicate cardamom syrup and finished with pistachio slivers.",
    ingredients: ["Maida", "Curd", "Pure Ghee", "Sugar Glaze", "Pistachios"],
    image: "/images/products/badusha.jpg",
  },
  {
    id: "gavvalu",
    name: "Gavvalu",
    teluguName: "గవ్వలు",
    category: "Traditional Sweets",
    price: 210,
    weight: "500g Pack",
    shortDescription:
      "Traditional hand-rolled shell-shaped crispy bites coated evenly in glossy caramelized jaggery and cardamom.",
    ingredients: ["Wheat & Rice Flour", "Organic Jaggery", "Pure Ghee", "Cardamom"],
    image: "/images/products/gavvalu.jpg",
    festiveSpecial: true,
  },
  {
    id: "poornalu",
    name: "Poornalu",
    teluguName: "పూర్ణాలు",
    category: "Traditional Sweets",
    price: 240,
    weight: "500g (8 Pcs)",
    shortDescription:
      "Sacred festive dumplings with a crisp golden urad-rice shell enclosing rich chana dal, coconut, and jaggery filling.",
    ingredients: ["Urad Dal", "Rice", "Chana Dal", "Fresh Coconut", "Jaggery", "Ghee"],
    image: "/images/products/poornalu.jpg",
    festiveSpecial: true,
    badge: "Naivedyam Special",
  },
  {
    id: "karas",
    name: "Karas",
    teluguName: "కారప్పూస",
    category: "Crispy Snacks",
    price: 190,
    weight: "500g Pack",
    shortDescription:
      "Boldly spiced, crunchy golden Andhra karappusa strands seasoned with Guntur red chilli, garlic, and roasted cumin.",
    ingredients: ["Besan", "Rice Flour", "Guntur Chilli", "Garlic", "Groundnut Oil"],
    image: "/images/products/karas.jpg",
    badge: "Spicy Crunch",
  },
  {
    id: "vampusa",
    name: "Vampusa",
    teluguName: "వాము పూస",
    category: "Crispy Snacks",
    price: 195,
    weight: "500g Pack",
    shortDescription:
      "Feather-light, delicate crispy gram flour sev infused with aromatic roasted carom seeds (vamu) for clean everyday snacking.",
    ingredients: ["Fine Besan", "Rice Flour", "Carom Seeds (Vamu)", "Rock Salt", "Pure Oil"],
    image: "/images/products/vampusa.jpg",
  },
  {
    id: "chakralu",
    name: "Chakralu",
    teluguName: "చక్రాలు",
    category: "Crispy Snacks",
    price: 200,
    weight: "500g Pack",
    shortDescription:
      "Hand-pressed golden rice-flour spirals enriched with butter, sesame, and cumin — irresistibly crisp in every ring.",
    ingredients: ["Rice Flour", "Urad Dal Flour", "Butter", "Sesame Seeds", "Cumin"],
    image: "/images/products/chakralu.jpg",
  },
  {
    id: "chekkalu",
    name: "Chekkalu",
    teluguName: "చెక్కలు",
    category: "Crispy Snacks",
    price: 210,
    weight: "500g Pack",
    shortDescription:
      "Authentic Andhra crispy rice crackers studded with soaked chana dal, fresh curry leaves, ginger, and crushed green chillies.",
    ingredients: ["Rice Flour", "Chana Dal", "Curry Leaves", "Ginger-Chilli", "Butter"],
    image: "/images/products/chekkalu.jpg",
    featured: true,
    badge: "Best Seller",
  },
  {
    id: "murukulu",
    name: "Murukulu",
    teluguName: "మురుకులు",
    category: "Crispy Snacks",
    price: 205,
    weight: "500g Pack",
    shortDescription:
      "Traditional hand-twisted crunchy coils crafted from stone-ground rice & moong flour with aromatic ajwain and sesame.",
    ingredients: ["Rice Flour", "Moong Dal", "Ajwain", "White Sesame", "Fresh Butter"],
    image: "/images/products/murukulu.jpg",
  },
  {
    id: "mixture",
    name: "Mixture",
    teluguName: "మిక్చర్",
    category: "Crispy Snacks",
    price: 220,
    weight: "500g Pack",
    shortDescription:
      "Signature Andhra spiced medley blending crisp boondi, fine sev, roasted peanuts, cashews, and aromatic fried curry leaves.",
    ingredients: ["Boondi", "Fine Sev", "Peanuts", "Cashews", "Curry Leaves", "Andhra Masala"],
    image: "/images/products/mixture.jpg",
    featured: true,
    badge: "Tea-Time Icon",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Lakshmi Narasimha Rao",
    location: "Tirupati, AP",
    occasion: "Sankranti Family Box",
    quote:
      "The Arisalu and Bobbatlu tasted exactly like my grandmother's kitchen in Vijayawada. Pure cow ghee aroma the moment you open the box!",
    rating: 5,
  },
  {
    id: 2,
    name: "Padmavathi Devi",
    location: "Hyderabad, TS",
    occasion: "Wedding Return Gifts (50 Boxes)",
    quote:
      "Ordered 50 festive hampers via WhatsApp for our daughter's wedding. Every single pack of Kaja, Boondi Laddu, and Chekkalu arrived fresh and crisp.",
    rating: 5,
  },
  {
    id: 3,
    name: "Srinivasulu Reddy",
    location: "Bengaluru, KA",
    occasion: "Monthly Home Snacks",
    quote:
      "My kids finish the Mixture, Vampusa, and Mysore Pak within days. Zero preservatives, clean packaging, and super prompt WhatsApp confirmation.",
    rating: 5,
  },
];
