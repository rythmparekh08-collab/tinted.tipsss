// Tinted Tipss - Product Catalog & Studio Services Data
// Handcrafted with love by Krupa Solanki | Mumbai, India
// 100% Authentic Portfolio & Instagram Artworks (@tinted.tipsss)

const PRODUCTS = [
  {
    id: "tt-01",
    name: "Coquette Bows & Gingham Box",
    category: "coquette-bows",
    categoryLabel: "Coquette Bows 🎀",
    price: 250,
    originalPrice: 499,
    badge: "Bestseller",
    rating: 5.0,
    reviewCount: 48,
    image: "assets/images/presson-box-red-bows.jpg",
    description: "Our signature coquette press-on set in clear acrylic storage box. Features delicate hand-painted red bows, pink gingham check tips, and high-gloss gel finish.",
    shapes: ["Almond", "Coffin", "Square", "Oval"],
    defaultShape: "Almond",
    lengths: ["Short", "Medium", "Long"],
    defaultLength: "Medium",
    sizes: ["XS", "S", "M", "L", "Custom"],
    defaultSize: "M",
    inStock: true,
    features: ["100% Hand-painted Gel", "Clear Acrylic Case Included", "Reusable 5+ times", "Includes Full Prep Kit"]
  },
  {
    id: "tt-02",
    name: "Pastel Pink & Baby Blue French",
    category: "everyday-chic",
    categoryLabel: "Everyday Chic ☕",
    price: 250,
    originalPrice: 499,
    badge: "Trending",
    rating: 4.9,
    reviewCount: 36,
    image: "assets/images/presson-box-pastel-blue.jpg",
    description: "Dainty soft pastel split French tips in baby blue and milky blush, accented with freshwater-style micro-pearls in a reusable acrylic box.",
    shapes: ["Almond", "Oval", "Square", "Coffin"],
    defaultShape: "Almond",
    lengths: ["Short", "Medium", "Long"],
    defaultLength: "Medium",
    sizes: ["XS", "S", "M", "L", "Custom"],
    defaultSize: "S",
    inStock: true,
    features: ["Pastel Split French", "Pearl Gem Accents", "Ultra-durable Salon Topcoat", "Free Prep Kit Included"]
  },
  {
    id: "tt-03",
    name: "Luxe Gold Chrome Starburst Box",
    category: "chrome-glazed",
    categoryLabel: "Chrome & Glazed 🪞",
    price: 250,
    originalPrice: 499,
    badge: "Luxe Edition",
    rating: 5.0,
    reviewCount: 52,
    image: "assets/images/presson-box-gold-chrome.jpg",
    description: "Opulent mirrored gold chrome rings, French tip cuffs, and twinkle star sparkles on glazed translucent nude base. Comes in a clear reusable case.",
    shapes: ["Almond", "Coffin", "Oval"],
    defaultShape: "Almond",
    lengths: ["Medium", "Long"],
    defaultLength: "Medium",
    sizes: ["XS", "S", "M", "L", "Custom"],
    defaultSize: "M",
    inStock: true,
    features: ["Mirror Gold Chrome Rings", "Star Sparkle Details", "Bridal & Party Vibe", "Complimentary Extra Tabs"]
  },
  {
    id: "tt-04",
    name: "Red Coquette French & Bows",
    category: "coquette-bows",
    categoryLabel: "Coquette Bows 🎀",
    price: 250,
    originalPrice: 499,
    badge: "Bestseller",
    rating: 5.0,
    reviewCount: 44,
    image: "assets/images/swatch-red-bow-french.jpg",
    description: "Crisp cherry red French tips with hand-painted 3D ribbon bow accent nail on almond silhouette. 100% studio-grade finish.",
    shapes: ["Almond", "Oval", "Square"],
    defaultShape: "Almond",
    lengths: ["Short", "Medium", "Long"],
    defaultLength: "Medium",
    sizes: ["XS", "S", "M", "L", "Custom"],
    defaultSize: "M",
    inStock: true,
    features: ["Hand-Painted Ribbon Bow", "Classic Red French Tips", "Zero Damage Wear", "Free Prep Kit Included"]
  },
  {
    id: "tt-05",
    name: "Festive Mandala Tribal Box",
    category: "bold-funky",
    categoryLabel: "Bold & Funky ⚡",
    price: 250,
    originalPrice: 499,
    badge: "Festival Pick",
    rating: 4.9,
    reviewCount: 29,
    image: "assets/images/presson-box-festive-tribal.jpg",
    description: "Hand-painted vibrant festive mandala and tribal patterns in rich royal blue, crimson, emerald, and saffron on soft gel tips in acrylic box.",
    shapes: ["Almond", "Coffin", "Square"],
    defaultShape: "Almond",
    lengths: ["Short", "Medium", "Long"],
    defaultLength: "Medium",
    sizes: ["XS", "S", "M", "L", "Custom"],
    defaultSize: "M",
    inStock: true,
    features: ["Intricate Mandala Art", "Vivid Festival Colors", "High-Shine Diamond Finish", "100% Handcrafted"]
  },
  {
    id: "tt-06",
    name: "Pretty in Pink Pinterest Almond",
    category: "coquette-bows",
    categoryLabel: "Coquette Bows 🎀",
    price: 250,
    originalPrice: 499,
    badge: "Pinterest Fave",
    rating: 4.9,
    reviewCount: 38,
    image: "assets/images/swatch-pretty-in-pink.jpg",
    description: "Straight out of Pinterest. Soft blush jelly base with hand-drawn mini bow details, polka dot accents, and glossy finish.",
    shapes: ["Almond", "Oval", "Square"],
    defaultShape: "Almond",
    lengths: ["Short", "Medium"],
    defaultLength: "Medium",
    sizes: ["XS", "S", "M", "L", "Custom"],
    defaultSize: "S",
    inStock: true,
    features: ["Dainty Bow Motifs", "Polka Dot French Accents", "Soft Blush Sheer", "Office & College Friendly"]
  },
  {
    id: "tt-07",
    name: "Velvet Wine Red Lace Manicure",
    category: "festive-bridal",
    categoryLabel: "Festive & Bridal 💍",
    price: 250,
    originalPrice: 499,
    badge: "Artisan Pick",
    rating: 5.0,
    reviewCount: 33,
    image: "assets/images/swatch-wine-red-lace.jpg",
    description: "Rich, deep wine red gloss almond nails designed for evening romance, cocktail parties, and festive celebrations. Luxurious salon depth.",
    shapes: ["Almond", "Coffin"],
    defaultShape: "Almond",
    lengths: ["Medium", "Long"],
    defaultLength: "Medium",
    sizes: ["XS", "S", "M", "L", "Custom"],
    defaultSize: "M",
    inStock: true,
    features: ["Deep Velvet Wine Gel", "Flattering Almond Apex", "Ultra-High Gloss Finish", "Reusable 5+ Times"]
  },
  {
    id: "tt-08",
    name: "Royal Blue & Gold Heart Swirls",
    category: "bold-funky",
    categoryLabel: "Bold & Funky ⚡",
    price: 250,
    originalPrice: 499,
    badge: "New Drop",
    rating: 4.8,
    reviewCount: 25,
    image: "assets/images/swatch-blue-heart-french.jpg",
    description: "Striking royal blue French tips with whimsical heart swirls and metallic gold foil flakes on natural nude base.",
    shapes: ["Almond", "Square", "Coffin"],
    defaultShape: "Almond",
    lengths: ["Short", "Medium", "Long"],
    defaultLength: "Medium",
    sizes: ["XS", "S", "M", "L", "Custom"],
    defaultSize: "M",
    inStock: true,
    features: ["Electric Cobalt French", "Hand-drawn Heart Swirls", "Real Gold Leaf Flakes", "Full Prep Kit Included"]
  }
];

const IN_STUDIO_SERVICES = [
  {
    id: "serv-01",
    category: "Natural Nails & Overlays",
    title: "Gel Polish on Natural Nails",
    price: "₹199",
    duration: "45 mins",
    description: "Precision Russian cuticle prep and application of high-gloss salon gel polish on your natural nails. Cured under LED lamp for long-lasting chip-free shine.",
    popular: true
  },
  {
    id: "serv-02",
    category: "Extensions",
    title: "Temporary Soft Extensions",
    price: "₹299",
    duration: "60 mins",
    description: "Custom-fitted soft gel tips shaped to your preferred length with smooth finish. Ideal for events, weekends, or special occasions without heavy commitment.",
    popular: true
  },
  {
    id: "serv-03",
    category: "Extensions",
    title: "Full Set Acrylic Extensions",
    price: "₹499",
    duration: "90 mins",
    description: "Full set of sculpted acrylic extensions built with balanced apex and structured durability. Shaped, buffed, and finished with topcoat.",
    popular: true
  },
  {
    id: "serv-04",
    category: "Custom Nail Art Add-Ons",
    title: "Coquette 3D Bows & Charms Art",
    price: "₹99+",
    duration: "25 mins",
    description: "Hand-sculpted ribbons, dainty pearls, and vintage line art accents added to your set. Price varies per number of accent nails.",
    popular: false
  },
  {
    id: "serv-05",
    category: "Custom Nail Art Add-Ons",
    title: "Glazed Donut & Liquid Metal Chrome",
    price: "₹99",
    duration: "20 mins",
    description: "High-shine chrome powder buffed over your manicure. Choose from Pearl Glaze, Liquid Silver, or Rose Gold mirror sheen.",
    popular: false
  },
  {
    id: "serv-06",
    category: "Maintenance & Removal",
    title: "Safe Gel Removal & Keratin Care",
    price: "₹99",
    duration: "30 mins",
    description: "Gentle soak-off removal with zero damage to natural nail plates, finished with nourishing cuticle oil massage and keratin treatment.",
    popular: false
  }
];

const INSTA_LOOKBOOK = [
  {
    id: "look-01",
    title: "Signature Red Bow Coquette",
    image: "assets/images/swatch-red-bow-french.jpg",
    tags: ["#CoquetteNails", "#RedFrenchTips", "#BowNailArt"],
    likes: "2.4k",
    client: "Rhea S., Mumbai",
    description: "Hand-painted coquette red ribbon accent on glossy almond French tips. One of our most requested sets!"
  },
  {
    id: "look-02",
    title: "Coquette Bows & Gingham Box",
    image: "assets/images/presson-box-red-bows.jpg",
    tags: ["#PressOnBox", "#CoquetteBows", "#LuxuryPackaging"],
    likes: "3.2k",
    client: "Tanya M., Mumbai",
    description: "Signature 10-piece press-on set in clear acrylic storage box with red ribbons, gingham check, and gold hoops."
  },
  {
    id: "look-03",
    title: "Gold Chrome Starburst Box Set",
    image: "assets/images/presson-box-gold-chrome.jpg",
    tags: ["#ChromeNails", "#GoldRings", "#PressOnSet"],
    likes: "3.5k",
    client: "Pooja V., Mumbai",
    description: "Press-on luxury box set with gold chrome borders, starburst sparkles, and French tips in clear acrylic case."
  },
  {
    id: "look-04",
    title: "Pastel Blue & Pink Split French",
    image: "assets/images/presson-box-pastel-blue.jpg",
    tags: ["#PastelFrench", "#PearlNails", "#CleanGirl"],
    likes: "2.7k",
    client: "Ananya M., Mumbai",
    description: "Soft baby blue and blush split French tips accented with freshwater-style pearls in reusable acrylic case."
  },
  {
    id: "look-05",
    title: "Wine Red Glamour & Lace",
    image: "assets/images/swatch-wine-red-lace.jpg",
    tags: ["#WineRedNails", "#WinterGlam", "#BespokeTips"],
    likes: "3.1k",
    client: "Simran K., Mumbai",
    description: "Deep cherry burgundy almond nails styled with delicate lace cuffs for evening glamour."
  },
  {
    id: "look-06",
    title: "Pretty in Pink Pinterest Dream",
    image: "assets/images/swatch-pretty-in-pink.jpg",
    tags: ["#PinterestNails", "#PrettyInPink", "#MumbaiNailArtist"],
    likes: "2.8k",
    client: "Kavya P., Mumbai",
    description: "Straight out of Pinterest: soft blush jelly tips with polka dots, pearl shine, and dainty bows."
  },
  {
    id: "look-07",
    title: "3D Embossed Floral Lace",
    image: "assets/images/swatch-3d-floral-lace.jpg",
    tags: ["#3DFlowers", "#BridalNailsMumbai", "#AcrylicArt"],
    likes: "4.8k",
    client: "Meera D., Mumbai",
    description: "Sculpted 3D acrylic flower petals over sheer French tips on red velvet. Ideal for weddings and parties."
  },
  {
    id: "look-08",
    title: "Royal Blue Heart Swirls & Gold",
    image: "assets/images/swatch-blue-heart-french.jpg",
    tags: ["#RoyalBlueNails", "#HeartSwirls", "#GoldFoil"],
    likes: "2.2k",
    client: "Tara V., Mumbai",
    description: "Vibrant cobalt blue French manicure with heart swirls and gold leaf flakes."
  }
];

const CLIENT_REVIEWS = [
  {
    id: "rev-01",
    name: "Rhea Sharma",
    location: "Kandivali West, Mumbai",
    rating: 5,
    title: "Unbelievable quality for ₹250!",
    comment: "I was stunned that a handcrafted gel set this detailed is just ₹250! The 3D bows and pearls stayed rock solid for 2 weeks with glue. I immediately ordered 3 more pairs for ₹700—such a steal!",
    date: "2 days ago",
    verified: true,
    setName: "Coquette Bows & Gingham Box"
  },
  {
    id: "rev-02",
    name: "Tanya Mehta",
    location: "Juhu, Mumbai",
    rating: 5,
    title: "Saved my life before my trip! ✨",
    comment: "Got the 2 pairs bundle for ₹450. The packaging is adorable, sizing is 100% accurate, and Krupa is so sweet on WhatsApp. 10/10 will never go back to overpriced salon acrylics.",
    date: "1 week ago",
    verified: true,
    setName: "Pastel Pink & Baby Blue French"
  },
  {
    id: "rev-03",
    name: "Dr. Alisha Kapadia",
    location: "Colaba, Mumbai",
    rating: 5,
    title: "Zero natural nail damage - finally!",
    comment: "As a doctor, I can't wear long nails during shifts. The adhesive tabs from Tinted Tipss let me pop these on for the weekend and remove them with zero peeling or damage to my nail bed.",
    date: "2 weeks ago",
    verified: true,
    setName: "Pretty in Pink Pinterest Almond"
  },
  {
    id: "rev-04",
    name: "Pooja Vora",
    location: "South Mumbai",
    rating: 5,
    title: "In-studio gel polish for ₹199 was flawless 💅",
    comment: "Visited Krupa for the ₹199 gel polish and ₹299 temporary extensions. She is so gentle and precise. Beautiful cozy studio vibe!",
    date: "3 weeks ago",
    verified: true,
    setName: "Gel Polish on Natural Nails"
  }
];

const FAQS = [
  {
    question: "How does the press-on bundle pricing work?",
    answer: "Our press-ons are priced at an accessible ₹250 for 1 pair, ₹450 for 2 pairs (save ₹50), and ₹700 for 3 pairs (save ₹50 more!). When you add sets to your bag, the bundle discount automatically applies!"
  },
  {
    question: "How long do Tinted Tipss press-on nails last?",
    answer: "With our waterproof adhesive tabs (great for weekends & photo shoots), they last 3 to 7 days. With our salon-grade nail glue and proper nail prep, they stay rock-solid for 2 to 3+ weeks!"
  },
  {
    question: "Are Tinted Tipss press-on nails reusable?",
    answer: "Yes! Because every set is handcrafted with multiple layers of durable salon gel and reinforced structure in reusable acrylic cases, they do not bend or snap. Simply buff away adhesive residue or dissolve tabs in warm soapy water, and your set is ready to wear 5+ times."
  },
  {
    question: "How do I find my accurate nail size?",
    answer: "Place a piece of tape across the widest part of your natural nail bed, mark the side walls with a pen, peel the tape off, and measure the distance in millimeters with a ruler. Check our interactive Sizing Guide to find your size (XS, S, M, L) or select 'Custom' to enter your exact mm measurements!"
  },
  {
    question: "What are your in-studio service prices in Mumbai?",
    answer: "Our studio services are budget-friendly and high-quality: Gel Polish on Natural Nails is ₹199, Temporary Extensions are ₹299, and Full Set Acrylic Extensions are ₹499. Nail art add-ons start at just ₹99!"
  },
  {
    question: "Do you offer custom designs from Pinterest / Instagram inspo?",
    answer: "Yes! Krupa loves bespoke commissions. Use our booking form or DM us on WhatsApp/Instagram with your reference photo. Krupa will guide you through shape, length, and confirm your order."
  },
  {
    question: "How long does making, dispatch and delivery take?",
    answer: "Every press-on set is handmade to order within 1 day. We dispatch within 2 working days. Pan-India shipping is \u20b980 and free on orders of \u20b91,000 or more. We confirm the delivery estimate on WhatsApp before payment."
  },
  {
    question: "What if my set arrives damaged or incorrect?",
    answer: "Please message us on WhatsApp within 48 hours of delivery with clear photos or an unboxing video. If we sent a damaged, wrong-design or wrong-size set, we will repair or replace it. For hygiene reasons, used or worn sets and custom sets made to your measurements cannot be exchanged for a change of mind."
  }
];

// Attach to window for standard script access
if (typeof window !== 'undefined') {
  window.PRODUCTS = PRODUCTS;
  window.IN_STUDIO_SERVICES = IN_STUDIO_SERVICES;
  window.INSTA_LOOKBOOK = INSTA_LOOKBOOK;
  window.CLIENT_REVIEWS = CLIENT_REVIEWS;
  window.FAQS = FAQS;
}
