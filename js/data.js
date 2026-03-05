const STORE = {
  name: "LUXE",
  currency: "$",
  freeShippingThreshold: 150,
  taxRate: 0.08
};

const CATEGORIES = [
  "all", "clothing", "footwear", "electronics", "accessories", "home", "beauty"
];

const PRODUCTS = [
  // Clothing
  {
    id: 1,
    category: "clothing",
    name: "Cashmere Turtleneck Sweater",
    brand: "Loro Piana",
    price: 850,
    originalPrice: 1100,
    rating: 4.9,
    reviews: 142,
    badge: "Sale",
    images: [
      "https://images.unsplash.com/photo-1574291814206-363acdf2aa79?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Crafted from pure Mongolian cashmere, this timeless turtleneck offers unparalleled softness and warmth. A luxury essential for the refined wardrobe.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["#EEDEC5", "#1A1A1A"],
    tags: ["winter", "cashmere", "luxury"],
    inStock: true,
    featured: true,
    isNew: false
  },
  {
    id: 2,
    category: "clothing",
    name: "Silk Evening Slip Dress",
    brand: "Saint Laurent",
    price: 1290,
    originalPrice: null,
    rating: 4.8,
    reviews: 89,
    badge: "Bestseller",
    images: [
      "https://images.unsplash.com/photo-1565593815598-a6e38206d2c1?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1550639524-a6f58345a052?auto=format&fit=crop&q=80&w=800"
    ],
    description: "A masterclass in minimalist evening wear. Cut from fluid silk-charmeuse that drapes beautifully over the frame, featuring delicate spaghetti straps.",
    sizes: ["XS", "S", "M", "L"],
    colors: ["#000000", "#800000"],
    tags: ["evening", "silk", "minimalist"],
    inStock: true,
    featured: true,
    isNew: false
  },
  {
    id: 3,
    category: "clothing",
    name: "Structured Wool Blazer",
    brand: "Balmain",
    price: 2450,
    originalPrice: null,
    rating: 5.0,
    reviews: 312,
    badge: "New",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Iconic sharply tailored blazer detailed with signature gold-tone embossed buttons. Made from grain de poudre wool.",
    sizes: ["S", "M", "L"],
    colors: ["#080808", "#ffffff"],
    tags: ["tailoring", "iconic", "wool"],
    inStock: true,
    featured: false,
    isNew: true
  },
  {
    id: 4,
    category: "clothing",
    name: "Pleated Trousers",
    brand: "The Row",
    price: 990,
    originalPrice: null,
    rating: 4.7,
    reviews: 56,
    badge: null,
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&q=80&w=800"
    ],
    description: "High-rise, wide-leg trousers that exemplify understated luxury. Fluid virgin wool gabardine fabric.",
    sizes: ["XS", "S", "M", "L"],
    colors: ["#F5EFE6", "#111111"],
    tags: ["trousers", "minimal", "wool"],
    inStock: true,
    featured: false,
    isNew: false
  },
  // Footwear
  {
    id: 5,
    category: "footwear",
    name: "Leather Chelsea Boots",
    brand: "Bottega Veneta",
    price: 1150,
    originalPrice: null,
    rating: 4.8,
    reviews: 210,
    badge: "Bestseller",
    images: [
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1581092523267-b50a04940cfd?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Chunky sole Chelsea boots crafted from smooth calf leather. Featuring elasticated side panels and a stacked lug sole.",
    sizes: ["38", "39", "40", "41", "42", "43"],
    colors: ["#000000", "#4A3B32"],
    tags: ["boots", "leather", "chunky"],
    inStock: true,
    featured: true,
    isNew: false
  },
  {
    id: 6,
    category: "footwear",
    name: "Suede Loafers",
    brand: "Brunello Cucinelli",
    price: 890,
    originalPrice: 1050,
    rating: 4.9,
    reviews: 134,
    badge: "Sale",
    images: [
      "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Unstructured suede loafers treated for water resistance. Unlined for maximum softness and barefoot wear.",
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["#8B7355", "#navy"],
    tags: ["loafers", "suede", "casual"],
    inStock: true,
    featured: false,
    isNew: false
  },
  {
    id: 7,
    category: "footwear",
    name: "Speed Sneakers",
    brand: "Balenciaga",
    price: 895,
    originalPrice: null,
    rating: 4.6,
    reviews: 420,
    badge: "New",
    images: [
      "https://images.unsplash.com/photo-1552346154-21d87f546921?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Iconic sock-like silhouette in recycled technical 3D knit. Ultra-flexible molded sole unit with 'No Memory' technology.",
    sizes: ["37", "38", "39", "40", "41"],
    colors: ["#000000", "#ffffff"],
    tags: ["sneakers", "knit", "streetwear"],
    inStock: true,
    featured: false,
    isNew: true
  },
  {
    id: 8,
    category: "footwear",
    name: "Classic Leather Pumps",
    brand: "Christian Louboutin",
    price: 795,
    originalPrice: null,
    rating: 4.7,
    reviews: 185,
    badge: null,
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1515347619362-e67bf7c980fd?auto=format&fit=crop&q=80&w=800"
    ],
    description: "A timeless stiletto crafted in Italy from polished patent leather, finished with the unmistakable red lacquered sole.",
    sizes: ["36", "37", "38", "39"],
    colors: ["#000000", "#FFFBEB"],
    tags: ["heels", "pumps", "patent"],
    inStock: true,
    featured: true,
    isNew: false
  },
  // Electronics
  {
    id: 9,
    category: "electronics",
    name: "Over-Ear Noise Cancelling Headphones",
    brand: "Bang & Olufsen",
    price: 899,
    originalPrice: null,
    rating: 4.8,
    reviews: 245,
    badge: "Bestseller",
    images: [
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Premium over-ear headphones made from lambskin leather and aluminum. Unrivaled active noise cancellation and acoustic performance.",
    sizes: null,
    colors: ["#1B1B1B", "#C9A96E"],
    tags: ["audio", "wireless", "headphones"],
    inStock: true,
    featured: true,
    isNew: false
  },
  {
    id: 10,
    category: "electronics",
    name: "Smart Watch Elite Edition",
    brand: "Apple",
    price: 1249,
    originalPrice: null,
    rating: 4.9,
    reviews: 892,
    badge: "New",
    images: [
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Titanium case partnered with a woven leather band. Features advanced health tracking, crash detection, and cellular connectivity.",
    sizes: null,
    colors: ["#silver", "#black"],
    tags: ["watch", "smart", "tech"],
    inStock: true,
    featured: false,
    isNew: true
  },
  {
    id: 11,
    category: "electronics",
    name: "Mechanical Keyboard",
    brand: "Keychron",
    price: 219,
    originalPrice: 249,
    rating: 4.7,
    reviews: 156,
    badge: "Sale",
    images: [
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1600289031464-74d374b64991?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Premium wireless mechanical keyboard with an all-metal chassis, customizable RGB, and tactile switches.",
    sizes: null,
    colors: ["#000000", "#7f8c8d"],
    tags: ["keyboard", "mechanical", "wireless"],
    inStock: true,
    featured: false,
    isNew: false
  },
  {
    id: 12,
    category: "electronics",
    name: "Portable Bluetooth Speaker",
    brand: "Bowers & Wilkins",
    price: 399,
    originalPrice: null,
    rating: 4.6,
    reviews: 88,
    badge: null,
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1589003071536-4158659dcae5?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Room-filling sound contained in a sleek, architectural aluminum enclosure. Up to 24 hours of battery life.",
    sizes: null,
    colors: ["#1e1e1e", "#goldenrod"],
    tags: ["speaker", "audio", "portable"],
    inStock: true,
    featured: false,
    isNew: false
  },
  // Accessories
  {
    id: 13,
    category: "accessories",
    name: "Aviator Sunglasses",
    brand: "Tom Ford",
    price: 495,
    originalPrice: null,
    rating: 4.8,
    reviews: 312,
    badge: "Bestseller",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Update on the classic aviator style. Features gold-tone metal frames and dark tinted gradient lenses.",
    sizes: null,
    colors: ["#C9A96E", "#000000"],
    tags: ["sunglasses", "eyewear", "summer"],
    inStock: true,
    featured: true,
    isNew: false
  },
  {
    id: 14,
    category: "accessories",
    name: "Leather Tote Bag",
    brand: "Celine",
    price: 1850,
    originalPrice: 2200,
    rating: 4.9,
    reviews: 142,
    badge: "Sale",
    images: [
      "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Large tote bag crafted from smooth calfskin. Unlined interior with a removable zipped pouch.",
    sizes: null,
    colors: ["#000000", "#785b3a"],
    tags: ["bag", "leather", "tote"],
    inStock: true,
    featured: false,
    isNew: false
  },
  {
    id: 15,
    category: "accessories",
    name: "Automatic Watch",
    brand: "Rolex",
    price: 12500,
    originalPrice: null,
    rating: 5.0,
    reviews: 45,
    badge: "New",
    images: [
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=800"
    ],
    description: "A timeless masterpiece of horology. Features a 40mm Oystersteel case, self-winding mechanical movement, and ceramic bezel.",
    sizes: null,
    colors: ["#silver"],
    tags: ["watch", "luxury", "automatic"],
    inStock: true,
    featured: true,
    isNew: true
  },
  {
    id: 16,
    category: "accessories",
    name: "Cashmere Scarf",
    brand: "Burberry",
    price: 520,
    originalPrice: null,
    rating: 4.8,
    reviews: 218,
    badge: null,
    images: [
      "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Woven on traditional looms in Scotland, this scarf is made from purely sourced cashmere and washed in local spring water for softness.",
    sizes: null,
    colors: ["#e3d8c8", "#111111"],
    tags: ["scarf", "cashmere", "winter"],
    inStock: true,
    featured: false,
    isNew: false
  },
  // Home
  {
    id: 17,
    category: "home",
    name: "Hand-Poured Scented Candle",
    brand: "Diptyque",
    price: 85,
    originalPrice: null,
    rating: 4.8,
    reviews: 310,
    badge: "Bestseller",
    images: [
      "https://images.unsplash.com/photo-1603006905593-b4eeb2ac3821?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1605651202774-7d573fd3f12d?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Signature Baies scent blending rose bouquet and blackcurrant leaves. Approximate 60 hours burn time in a minimalist glass vessel.",
    sizes: null,
    colors: null,
    tags: ["candle", "home", "scent"],
    inStock: true,
    featured: true,
    isNew: false
  },
  {
    id: 18,
    category: "home",
    name: "Linen Duvet Cover",
    brand: "Tekla",
    price: 320,
    originalPrice: 400,
    rating: 4.7,
    reviews: 145,
    badge: "Sale",
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1579656592043-a20e25a4aa4b?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Woven from 100% organic European flax. Garment-washed for a soft finish that gets better with every wash.",
    sizes: ["Queen", "King"],
    colors: ["#F5EFE6", "#7b8a87"],
    tags: ["bedding", "linen", "organic"],
    inStock: true,
    featured: false,
    isNew: false
  },
  {
    id: 19,
    category: "home",
    name: "Crystal Wine Glasses (Set of 2)",
    brand: "Baccarat",
    price: 290,
    originalPrice: null,
    rating: 4.9,
    reviews: 88,
    badge: "New",
    images: [
      "https://images.unsplash.com/photo-1549416878-b9ca95e1bb78?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1573055418049-c8e0b4dd12ff?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Flawlessly crafted from pure crystal, designed to elevate the tasting experience of fine wines.",
    sizes: null,
    colors: null,
    tags: ["glassware", "crystal", "dining"],
    inStock: true,
    featured: false,
    isNew: true
  },
  {
    id: 20,
    category: "home",
    name: "Ceramic Vase",
    brand: "Ferm Living",
    price: 155,
    originalPrice: null,
    rating: 4.6,
    reviews: 54,
    badge: null,
    images: [
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1613491956563-7e4529edb549?auto=format&fit=crop&q=80&w=800"
    ],
    description: "A sculptural stoneware vase merging distinct geometric shapes into a unique statement piece.",
    sizes: null,
    colors: ["#e5dccf", "#080808"],
    tags: ["decor", "vase", "ceramic"],
    inStock: true,
    featured: false,
    isNew: false
  },
  // Beauty
  {
    id: 21,
    category: "beauty",
    name: "Eau de Parfum",
    brand: "Le Labo",
    price: 320,
    originalPrice: null,
    rating: 4.9,
    reviews: 560,
    badge: "Bestseller",
    images: [
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Santal 33: A woody, aromatic fragrance with notes of cardamom, iris, violet, ambrox, and Australian sandalwood.",
    sizes: ["50ml", "100ml"],
    colors: null,
    tags: ["fragrance", "perfume", "unisex"],
    inStock: true,
    featured: true,
    isNew: false
  },
  {
    id: 22,
    category: "beauty",
    name: "Regenerating Face Cream",
    brand: "La Mer",
    price: 380,
    originalPrice: 420,
    rating: 4.8,
    reviews: 412,
    badge: "Sale",
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Deeply moisturizing face cream infused with the renewing cell-renewing Miracle Broth™.",
    sizes: ["30ml", "60ml"],
    colors: null,
    tags: ["skincare", "moisturizer", "anti-aging"],
    inStock: true,
    featured: false,
    isNew: false
  },
  {
    id: 23,
    category: "beauty",
    name: "Luxury Lip Color",
    brand: "Tom Ford",
    price: 60,
    originalPrice: null,
    rating: 4.7,
    reviews: 215,
    badge: "New",
    images: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Ultra-creamy texture with an incredibly smooth application. Highly pigmented for maximum impact.",
    sizes: null,
    colors: ["#941D2D", "#C86A5F", "#823A40"],
    tags: ["makeup", "lipstick", "lips"],
    inStock: true,
    featured: false,
    isNew: true
  },
  {
    id: 24,
    category: "beauty",
    name: "Repair Serum",
    brand: "Estée Lauder",
    price: 125,
    originalPrice: null,
    rating: 4.8,
    reviews: 890,
    badge: null,
    images: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Advanced night repair synchronized multi-recovery complex. Reduces the look of multiple signs of aging.",
    sizes: ["30ml", "50ml", "75ml"],
    colors: null,
    tags: ["skincare", "serum", "repair"],
    inStock: true,
    featured: false,
    isNew: false
  }
];

// Utility Functions
function getProductById(id) {
  return PRODUCTS.find(p => p.id === parseInt(id)) || null;
}

function getProductsByCategory(cat) {
  if (cat === "all" || !cat) return PRODUCTS;
  return PRODUCTS.filter(p => p.category === cat);
}

function getFeaturedProducts() {
  return PRODUCTS.filter(p => p.featured === true);
}

function getNewProducts() {
  return PRODUCTS.filter(p => p.isNew === true);
}

function getRelatedProducts(product, limit) {
  if(!product) return [];
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id);
  // shuffle and take limit
  return related.sort(() => 0.5 - Math.random()).slice(0, limit);
}

function formatPrice(number) {
  return STORE.currency + number.toFixed(2);
}

function getStarHTML(rating) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
  
  let html = "";
  for(let i=0; i<fullStars; i++) {
    html += '<span class="star gold">★</span>';
  }
  if(halfStar) {
    // using a simple trick for half star or just a gold star if it's over 0.5
    html += '<span class="star gold half">★</span>';
  }
  for(let i=0; i<emptyStars; i++) {
    html += '<span class="star dim">★</span>';
  }
  return html;
}
