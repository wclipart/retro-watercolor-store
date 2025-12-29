// Product Data (12 products for demo)
const products = [
  {
    id: 1,
    title: "Vintage Wildflower Collection",
    category: "flowers",
    price: 12.99,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1462275646964-a0e338679c17?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&h=600&fit=crop"
    ],
    description: "Beautiful hand-painted watercolor wildflowers including daisies, lavender, poppies, and more. Perfect for scrapbooking, invitations, and digital designs.",
    files_included: ["PNG", "SVG", "AI"],
    dimensions: "3000 x 4000px",
    quantity: 25,
    license: "Commercial",
    tags: ["vintage", "flowers", "nature", "pastel"],
    featured: true,
    badge: "Bestseller"
  },
  {
    id: 2,
    title: "Retro Botanical Pressed Flowers",
    category: "flowers",
    price: 9.99,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1587316830557-09d8268d8c22?w=600&h=600&fit=crop"
    ],
    description: "Delicate pressed flower illustrations inspired by Victorian botanical journals. Includes roses, peonies, and forget-me-nots.",
    files_included: ["PNG", "SVG"],
    dimensions: "2500 x 3500px",
    quantity: 18,
    license: "Commercial",
    tags: ["botanical", "vintage", "flowers", "elegant"],
    featured: false,
    badge: null
  },
  {
    id: 3,
    title: "80s Retro Clouds & Rainbows",
    category: "nature",
    price: 7.99,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=600&h=600&fit=crop"
    ],
    description: "Bright and cheerful 80s-inspired clouds, rainbows, and sunbursts. Perfect for retro-themed projects and party decorations.",
    files_included: ["PNG", "SVG"],
    dimensions: "2000 x 2000px",
    quantity: 15,
    license: "Commercial",
    tags: ["retro", "clouds", "rainbow", "80s", "bright"],
    featured: true,
    badge: "Popular"
  },
  {
    id: 4,
    title: "Autumn Leaves & Acorns",
    category: "nature",
    price: 11.99,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1476820865390-c52aeebb9891?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1508193638397-1c4234db14d9?w=600&h=600&fit=crop"
    ],
    description: "Cozy autumn collection featuring watercolor oak leaves, maple leaves, acorns, and pinecones in warm earth tones.",
    files_included: ["PNG", "SVG", "AI"],
    dimensions: "2800 x 3800px",
    quantity: 20,
    license: "Commercial",
    tags: ["autumn", "fall", "leaves", "nature", "warm"],
    featured: false,
    badge: null
  },
  {
    id: 5,
    title: "Cute Forest Animals",
    category: "animals",
    price: 14.99,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=600&h=600&fit=crop"
    ],
    description: "Adorable forest animals including foxes, deer, owls, rabbits, and hedgehogs in soft watercolor style.",
    files_included: ["PNG", "SVG", "AI"],
    dimensions: "3000 x 4000px",
    quantity: 30,
    license: "Commercial",
    tags: ["cute", "animals", "forest", "wildlife", "kids"],
    featured: true,
    badge: "New"
  },
  {
    id: 6,
    title: "Butterfly & Moth Collection",
    category: "animals",
    price: 8.99,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1452570053594-1b985d6ea218?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1452570053594-1b985d6ea218?w=600&h=600&fit=crop"
    ],
    description: "Elegant butterfly and moth illustrations featuring monarch, swallowtail, and morpho species in vibrant colors.",
    files_included: ["PNG", "SVG"],
    dimensions: "2500 x 3500px",
    quantity: 22,
    license: "Commercial",
    tags: ["butterflies", "moths", "insects", "elegant", "nature"],
    featured: false,
    badge: null
  },
  {
    id: 7,
    title: "Vintage Fashion Illustrations",
    category: "people",
    price: 16.99,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=600&h=600&fit=crop"
    ],
    description: "Chic 1950s-inspired fashion figures and accessories including hats, gloves, and jewelry. Perfect for vintage projects.",
    files_included: ["PNG", "SVG", "AI"],
    dimensions: "3000 x 4500px",
    quantity: 35,
    license: "Commercial",
    tags: ["fashion", "vintage", "people", "retro", "elegant"],
    featured: true,
    badge: "Trending"
  },
  {
    id: 8,
    title: "Cute Character Faces",
    category: "people",
    price: 10.99,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop"
    ],
    description: "Whimsical character faces and expressions in soft watercolor style. Great for stickers, cards, and illustrations.",
    files_included: ["PNG", "SVG"],
    dimensions: "2000 x 2500px",
    quantity: 40,
    license: "Commercial",
    tags: ["cute", "faces", "characters", "expressions", "whimsical"],
    featured: false,
    badge: null
  },
  {
    id: 9,
    title: "Vintage Kitchen Collection",
    category: "objects",
    price: 13.99,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=600&h=600&fit=crop"
    ],
    description: "Nostalgic kitchen items including retro appliances, utensils, and food illustrations. Perfect for recipe books and culinary projects.",
    files_included: ["PNG", "SVG", "AI"],
    dimensions: "2800 x 3800px",
    quantity: 28,
    license: "Commercial",
    tags: ["kitchen", "vintage", "retro", "food", "home"],
    featured: true,
    badge: "Sale"
  },
  {
    id: 10,
    title: "Office Supplies & Tools",
    category: "objects",
    price: 9.99,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=600&h=600&fit=crop"
    ],
    description: "Classic office supplies and tools illustrated in charming watercolor style. Includes pens, scissors, rulers, and more.",
    files_included: ["PNG", "SVG"],
    dimensions: "2500 x 3500px",
    quantity: 24,
    license: "Commercial",
    tags: ["office", "supplies", "tools", "vintage", "work"],
    featured: false,
    badge: null
  },
  {
    id: 11,
    title: "Seamless Floral Patterns",
    category: "patterns",
    price: 15.99,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1462275646964-a0e338679c17?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&h=600&fit=crop"
    ],
    description: "Beautiful seamless watercolor floral patterns that repeat perfectly. Great for backgrounds, wrapping paper, and fabric designs.",
    files_included: ["PNG", "SVG", "PAT"],
    dimensions: "4000 x 4000px",
    quantity: 12,
    license: "Commercial",
    tags: ["patterns", "seamless", "floral", "background", "fabric"],
    featured: true,
    badge: "Premium"
  },
  {
    id: 12,
    title: "Retro Dots & Stripes",
    category: "patterns",
    price: 7.99,
    currency: "USD",
    images: [
      "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600&h=600&fit=crop"
    ],
    description: "Fun and playful 80s-inspired dot and stripe patterns in bright watercolor colors. Perfect for party decorations and scrapbooking.",
    files_included: ["PNG", "SVG"],
    dimensions: "3000 x 3000px",
    quantity: 20,
    license: "Commercial",
    tags: ["patterns", "dots", "stripes", "retro", "80s", "playful"],
    featured: false,
    badge: null
  }
];

// Categories data
const categories = [
  { id: "flowers", name: "Flowers", icon: "🌸", count: 2 },
  { id: "nature", name: "Nature", icon: "🌿", count: 2 },
  { id: "animals", name: "Animals", icon: "🦋", count: 2 },
  { id: "people", name: "People", icon: "👤", count: 2 },
  { id: "objects", name: "Objects", icon: "🏺", count: 2 },
  { id: "patterns", name: "Patterns", icon: "🎨", count: 2 }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { products, categories };
}
