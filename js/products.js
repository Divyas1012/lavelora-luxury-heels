// LAVÉLORA - Products Catalog
const products = [
  {
    id: 1,
    name: "Lavender Crystal Heel",
    tagline: "Elegance in Bloom",
    category: "Evening Glam",
    price: 895,
    originalPrice: 895,
    rating: 4.9,
    reviewsCount: 124,
    sizes: [36, 37, 38, 39, 40, 41],
    colors: ["Lavender", "Silver", "Champagne"],
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596702990243-7f28741362e4?q=80&w=800&auto=format&fit=crop"
    ],
    description: "An exquisite evening stiletto crafted from premium Italian suede in soft lavender. Features hand-placed Swarovski crystals that catch light beautifully with every step, and an elegant wrap-around ankle strap.",
    details: {
      material: "100% Italian Suede Upper, Leather Lining & Sole",
      heelHeight: "105mm / 4.1 inches",
      fit: "Fits true to size. We recommend ordering your normal size.",
      origin: "Handcrafted in Florence, Italy",
      features: [
        "Swarovski crystal embellishments",
        "Buffered leather sole with signature gold logo plate",
        "Cushioned memory foam insole for premium comfort",
        "Includes velvet dust bags and signature luxury drawer box"
      ]
    },
    reviews: [
      { user: "Victoria R.", rating: 5, date: "July 2, 2026", comment: "Absolutely breathtaking! The crystals shine like diamonds. They are surprisingly comfortable for a 105mm heel." },
      { user: "Genevieve L.", rating: 5, date: "June 18, 2026", comment: "The perfect lavender shade. The packaging was beautiful and the fit is perfect." }
    ],
    isBestseller: true,
    isNew: false
  },
  {
    id: 2,
    name: "Pearl Elegance Pumps",
    tagline: "Timeless Sophistication",
    category: "Bridal Luxury",
    price: 950,
    originalPrice: 1100,
    rating: 4.8,
    reviewsCount: 89,
    sizes: [36, 37, 38, 39, 40],
    colors: ["Ivory", "Soft Lavender", "Blush"],
    images: [
      "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512374382149-43345095a84f?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Crafted in pristine silk satin, the Pearl Elegance Pump is adorned with a delicate collar of hand-strung freshwater pearls. This sophisticated silhouette is designed to elevate your bridal or formal attire.",
    details: {
      material: "Premium Silk Satin, Calf Leather Lining, Hand-Selected Freshwater Pearls",
      heelHeight: "85mm / 3.3 inches",
      fit: "Runs slightly narrow. If you are between sizes, we recommend ordering a half size up.",
      origin: "Handcrafted in Naples, Italy",
      features: [
        "Genuine freshwater pearl anklet strap with clasp closure",
        "Pointed toe classic silhouette",
        "Double-padded leather lining for bridal comfort",
        "Delivered in a collector's edition white satin dust box"
      ]
    },
    reviews: [
      { user: "Alexandra M.", rating: 5, date: "May 29, 2026", comment: "Wore these for my wedding and they were flawless. No pain even after 6 hours on my feet!" }
    ],
    isBestseller: true,
    isNew: true
  },
  {
    id: 3,
    name: "White Satin Bridal Heel",
    tagline: "The Perfect Walk",
    category: "Bridal Luxury",
    price: 875,
    originalPrice: 875,
    rating: 4.9,
    reviewsCount: 112,
    sizes: [35, 36, 37, 38, 39, 40, 41],
    colors: ["Ivory White", "Champagne"],
    images: [
      "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1508609348619-a19b0225d371?q=80&w=800&auto=format&fit=crop"
    ],
    description: "The ultimate bridal pump, featuring a classic pointed toe, a graceful d'Orsay cut, and a luxurious white silk satin finish. Embellished with a brilliant flower-burst crystal buckle at the toe box.",
    details: {
      material: "Italian Silk Satin Upper, Leather Lining & Sole",
      heelHeight: "100mm / 3.9 inches",
      fit: "Fits true to size.",
      origin: "Handcrafted in Florence, Italy",
      features: [
        "Crystal floral buckle detail",
        "Graceful d'Orsay side cut",
        "Slightly wider toe-box for extended comfort",
        "Beautiful blue crystal embedded on the sole for 'something blue'"
      ]
    },
    reviews: [
      { user: "Sophia K.", rating: 5, date: "April 14, 2026", comment: "Stunning! The crystal detail is very high quality and looks incredibly expensive." }
    ],
    isBestseller: true,
    isNew: false
  },
  {
    id: 4,
    name: "Royal Violet Stiletto",
    tagline: "Majestic Power",
    category: "Designer Stilettos",
    price: 920,
    originalPrice: 920,
    rating: 4.7,
    reviewsCount: 76,
    sizes: [37, 38, 39, 40, 41],
    colors: ["Royal Violet", "Midnight Black"],
    images: [
      "https://images.unsplash.com/photo-1581089781785-603411fa81e5?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515347611151-a1e36d5c6325?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Make a powerful statement with the Royal Violet Stiletto. Made of premium high-shine patent leather in a deep orchid violet, this ultra-sleek heel features a razor-sharp profile and a polished metal stiletto spike.",
    details: {
      material: "Italian Patent Leather, Steel-Reinforced Core, Leather Outsole",
      heelHeight: "110mm / 4.3 inches",
      fit: "Fits true to size. Very high arch.",
      origin: "Handcrafted in Milan, Italy",
      features: [
        "Sleek polished metal heel tip",
        "High-shine patent leather finish in rich violet",
        "Anti-slip grip on leather sole",
        "Bold silhouette designed for high-profile evenings"
      ]
    },
    reviews: [
      { user: "Isabella G.", rating: 4, date: "June 25, 2026", comment: "An absolutely gorgeous shoe. Very high stiletto, so definitely for seasoned heel wearers, but worth every bit of style!" }
    ],
    isBestseller: true,
    isNew: false
  },
  {
    id: 5,
    name: "Diamond Luxe Heel",
    tagline: "Radiant Opulence",
    category: "Evening Glam",
    price: 1250,
    originalPrice: 1250,
    rating: 5.0,
    reviewsCount: 43,
    sizes: [36, 37, 38, 39, 40],
    colors: ["Diamond Silver", "Gold Luxe"],
    images: [
      "https://images.unsplash.com/photo-1579298245158-33e8f568f7d3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop"
    ],
    description: "The epitome of high luxury, the Diamond Luxe Heel features structured cage straps crafted from metallic silver calfskin, encrusted with brilliant hand-set round and emerald-cut premium crystals.",
    details: {
      material: "Metallic Calf Leather, Micro-faceted Crystals, Suede Insole",
      heelHeight: "105mm / 4.1 inches",
      fit: "Fits true to size.",
      origin: "Handcrafted in Florence, Italy",
      features: [
        "Over 1,200 micro-crystals hand-applied across cage straps",
        "Rear zipper closure with leather pull tab",
        "Signature gold plated sole details",
        "Includes specialized travel case"
      ]
    },
    reviews: [
      { user: "Charlotte P.", rating: 5, date: "March 11, 2026", comment: "These are pieces of art! I felt like royalty wearing them to the gala. Exceptional craftsmanship." }
    ],
    isBestseller: true,
    isNew: true
  },
  {
    id: 6,
    name: "Orchid Elegance Pumps",
    tagline: "Graceful Fluidity",
    category: "Designer Stilettos",
    price: 780,
    originalPrice: 850,
    rating: 4.6,
    reviewsCount: 95,
    sizes: [36, 37, 38, 39, 40, 41],
    colors: ["Orchid Pink", "Soft Lavender", "Nude Leather"],
    images: [
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop"
    ],
    description: "A soft, romantic take on the classic pump. Rendered in buttery soft orchid pink lambskin leather, this style is highlighted by its elegant curved heel and modern asymmetric toe cutout.",
    details: {
      material: "Buttery Lambskin Leather Upper, Leather Lining and Outsole",
      heelHeight: "90mm / 3.5 inches",
      fit: "Fits true to size.",
      origin: "Handcrafted in Venice, Italy",
      features: [
        "Asymmetric vamp line detailing",
        "Architectural curved block-stiletto heel",
        "Super soft leather that adapts to your foot shape",
        "Elegant neutral tones perfect for day-to-night styling"
      ]
    },
    reviews: [
      { user: "Emilia S.", rating: 5, date: "April 30, 2026", comment: "The leather is incredibly soft. Usually stilettos rub my heels, but these felt broken-in on day one!" }
    ],
    isBestseller: true,
    isNew: false
  },
  {
    id: 7,
    name: "Moonlight Pearl Heel",
    tagline: "Ethereal Romance",
    category: "Bridal Luxury",
    price: 995,
    originalPrice: 995,
    rating: 4.9,
    reviewsCount: 57,
    sizes: [36, 37, 38, 39, 40],
    colors: ["Moonlight Pearl", "Rosewater"],
    images: [
      "https://images.unsplash.com/photo-1582966772680-860e372bb558?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Featuring a shimmering pearlescent leather upper and an architectural heel wrapped in circular mother-of-pearl tiles. A romantic, classic silhouette designed for memorable special occasions.",
    details: {
      material: "Pearlescent Goat Leather, Mother-of-pearl tiled heel",
      heelHeight: "95mm / 3.7 inches",
      fit: "Fits true to size.",
      origin: "Handcrafted in Naples, Italy",
      features: [
        "Unique mosaic mother-of-pearl heel column",
        "Delicate wrap ankle strap with pearl buckle",
        "Fully cushioned kidskin lining",
        "Comes with custom protective sole shields"
      ]
    },
    reviews: [
      { user: "Helena T.", rating: 5, date: "June 1, 2026", comment: "The heel is sensational in person. It catches the moonlight and looks absolutely magical." }
    ],
    isBestseller: true,
    isNew: false
  },
  {
    id: 8,
    name: "Velvet Lavender Stiletto",
    tagline: "Plush Glamour",
    category: "Limited Edition",
    price: 1150,
    originalPrice: 1150,
    rating: 5.0,
    reviewsCount: 38,
    sizes: [37, 38, 39, 40],
    colors: ["Deep Lavender", "Emerald Velvet"],
    images: [
      "https://images.unsplash.com/photo-1596702990243-7f28741362e4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop"
    ],
    description: "An exclusive limited release. Crafted from deep velvet in rich lavender tones with a sculpted gold organic branch stiletto heel. A collectible masterpiece combining premium footwear design with jewelry art.",
    details: {
      material: "Premium Silk Velvet Upper, Gold-Gilded Brass Metal Heel",
      heelHeight: "105mm / 4.1 inches",
      fit: "Fits true to size. Designed for formal wear.",
      origin: "Handcrafted in Florence, Italy",
      features: [
        "Sculptural cast-brass heel column with gold plating",
        "Rich silk-blend velvet with premium pile density",
        "Individually numbered gold plate on outer sole",
        "Packaged in a purple velvet chest with key lock"
      ]
    },
    reviews: [
      { user: "Olivia D.", rating: 5, date: "May 10, 2026", comment: "The gold branch heel is breathtaking. An absolute showstopper of a shoe. I bought them as a collector's item and they are perfect." }
    ],
    isBestseller: true,
    isNew: true
  },
  {
    id: 9,
    name: "Aurora Rose Stiletto",
    tagline: "Celestial Petals",
    category: "Evening Glam",
    price: 890,
    originalPrice: 990,
    rating: 4.8,
    reviewsCount: 52,
    sizes: [36, 37, 38, 39, 40, 41],
    colors: ["Blush Gold", "Silver Lavender"],
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579298245158-33e8f568f7d3?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Inspired by the celestial lights of the aurora, this stiletto features metallic rose-gold straps winding around the foot, finished with hand-painted leather floral elements at the heel counter.",
    details: {
      material: "Metallic Calfskin and Nappa Leather Flowers",
      heelHeight: "100mm / 3.9 inches",
      fit: "Fits true to size.",
      origin: "Handcrafted in Florence, Italy",
      features: [
        "Handcrafted leather flower embellishments",
        "Adjustable spiral ankle-wrap style",
        "Polished leather sole with comfort pads"
      ]
    },
    reviews: [],
    isBestseller: false,
    isNew: true
  },
  {
    id: 10,
    name: "Midnight Lace Heel",
    tagline: "Dark Intrigue",
    category: "Evening Glam",
    price: 850,
    originalPrice: 850,
    rating: 4.7,
    reviewsCount: 61,
    sizes: [35, 36, 37, 38, 39, 40, 41],
    colors: ["Noir Black", "Noir Lavender"],
    images: [
      "https://images.unsplash.com/photo-1515347611151-a1e36d5c6325?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581089781785-603411fa81e5?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Delicate Chantilly lace laid over fine mesh panels gives this pump an ethereal, weightless appearance. Structured with premium black calfskin piping and a classic slender stiletto heel.",
    details: {
      material: "Chantilly Lace, Nylon Mesh, Calf Leather Piping",
      heelHeight: "100mm / 3.9 inches",
      fit: "Fits true to size.",
      origin: "Handcrafted in Milan, Italy",
      features: [
        "Sheer mesh and lace paneling",
        "Reinforced toe cap and heel counter",
        "Soft kidskin footbed lining"
      ]
    },
    reviews: [],
    isBestseller: false,
    isNew: false
  },
  {
    id: 11,
    name: "Lavender Dream Sandal",
    tagline: "Effortless Charm",
    category: "Designer Stilettos",
    price: 740,
    originalPrice: 740,
    rating: 4.5,
    reviewsCount: 39,
    sizes: [36, 37, 38, 39, 40, 41],
    colors: ["Lavender Mist", "Blush Satin"],
    images: [
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop"
    ],
    description: "An elegant, strappy kitten-style stiletto designed for versatility and day-long wear. Soft lavender straps cross in a minimalist lattice design, fastened with a tiny silver buckle.",
    details: {
      material: "Nappa Leather Upper, Cushioned Leather Sole",
      heelHeight: "75mm / 2.9 inches",
      fit: "Fits true to size.",
      origin: "Handcrafted in Venice, Italy",
      features: [
        "Comfortable mid-height stiletto heel",
        "Minimalist criss-cross strap configuration",
        "Delicate square toe-box detail"
      ]
    },
    reviews: [],
    isBestseller: false,
    isNew: false
  },
  {
    id: 12,
    name: "Gold Majestic Pump",
    tagline: "Liquid Gold",
    category: "Evening Glam",
    price: 980,
    originalPrice: 980,
    rating: 4.9,
    reviewsCount: 88,
    sizes: [36, 37, 38, 39, 40],
    colors: ["Liquid Gold", "Liquid Silver"],
    images: [
      "https://images.unsplash.com/photo-1579298245158-33e8f568f7d3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Crafted in spectacular metallic specchio leather, this pump mimics the look of liquid gold. Hand-sculpted in Florence with a signature hexagonal golden buckle encrusted with yellow topazes.",
    details: {
      material: "Premium Specchio Patent Calfskin, Topaz Crystals",
      heelHeight: "105mm / 4.1 inches",
      fit: "Fits true to size.",
      origin: "Handcrafted in Florence, Italy",
      features: [
        "Hexagonal metal hardware buckle adorned with yellow semi-precious stones",
        "High-reflectivity mirror leather finish",
        "Gold-tone metal tip stiletto"
      ]
    },
    reviews: [],
    isBestseller: false,
    isNew: false
  },
  {
    id: 13,
    name: "Ivory Blossom Slingback",
    tagline: "Garden Romance",
    category: "Bridal Luxury",
    price: 820,
    originalPrice: 820,
    rating: 4.8,
    reviewsCount: 42,
    sizes: [36, 37, 38, 39, 40, 41],
    colors: ["Ivory", "Soft Lavender"],
    images: [
      "https://images.unsplash.com/photo-1512374382149-43345095a84f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?q=80&w=800&auto=format&fit=crop"
    ],
    description: "A feminine slingback pump featuring delicate organza floral appliques at the toe box. Ideal for spring weddings, garden parties, or modern bridal styling. Elegant, low-profile and stable.",
    details: {
      material: "Satin upper with Silk Organza flowers, Calf Leather inner",
      heelHeight: "80mm / 3.1 inches",
      fit: "True to size.",
      origin: "Handcrafted in Naples, Italy",
      features: [
        "Hand-formed organza white flower petals",
        "Elasticated slingback strap for customizable fit",
        "Elegant low-arch stiletto"
      ]
    },
    reviews: [],
    isBestseller: false,
    isNew: false
  },
  {
    id: 14,
    name: "Sunset Lilac Heel",
    tagline: "Vibrant Horizon",
    category: "Designer Stilettos",
    price: 860,
    originalPrice: 860,
    rating: 4.7,
    reviewsCount: 31,
    sizes: [36, 37, 38, 39, 40],
    colors: ["Lilac Purple", "Coral Blush"],
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Featuring a vibrant dual-tone suede layout inspired by Tuscan sunsets. The heel fades from a delicate orchid lilac to deep magenta, creating a stunning visual effect in movement.",
    details: {
      material: "Tuscan Kid Suede Upper, Leather lining",
      heelHeight: "100mm / 3.9 inches",
      fit: "Fits true to size.",
      origin: "Handcrafted in Florence, Italy",
      features: [
        "Ombre-gradient dyed suede panels",
        "Slender covered heel post",
        "Signature metal script badge on arch"
      ]
    },
    reviews: [],
    isBestseller: false,
    isNew: false
  },
  {
    id: 15,
    name: "Platinum Glitz Pump",
    tagline: "Midnight Sparkle",
    category: "Evening Glam",
    price: 990,
    originalPrice: 1100,
    rating: 4.9,
    reviewsCount: 104,
    sizes: [36, 37, 38, 39, 40, 41],
    colors: ["Platinum Silver", "Gold Glitz"],
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?q=80&w=800&auto=format&fit=crop"
    ],
    description: "A shimmering masterpiece crafted from metallic platinum lamé leather and covered in fine silver glitter dust. Highlighted with a crystal-encrusted ankle cuff that acts as fine jewelry.",
    details: {
      material: "Glitter Lamé Leather, Crystal Cuff strap, Leather outsole",
      heelHeight: "105mm / 4.1 inches",
      fit: "Fits true to size.",
      origin: "Handcrafted in Naples, Italy",
      features: [
        "Detachable jewelry-style crystal ankle cuff",
        "Refined glitter mesh finish that does not flake",
        "Buffered leather sole with gold logo detailing"
      ]
    },
    reviews: [],
    isBestseller: false,
    isNew: false
  },
  {
    id: 16,
    name: "Classic Nude Stiletto",
    tagline: "Essential Minimalist",
    category: "Designer Stilettos",
    price: 695,
    originalPrice: 695,
    rating: 4.8,
    reviewsCount: 156,
    sizes: [35, 36, 37, 38, 39, 40, 41],
    colors: ["Nude Beige", "Ivory Cream", "Midnight Black"],
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512374382149-43345095a84f?q=80&w=800&auto=format&fit=crop"
    ],
    description: "The wardrobe foundation. Crafted in ultra-premium calf leather in a soft nude beige that elongates the leg. Made with an ergonomic arch support system that makes it wearable all day.",
    details: {
      material: "Premium Italian Calfskin Leather, Ortholite Comfort Insole",
      heelHeight: "90mm / 3.5 inches",
      fit: "Fits true to size. Exceptional comfort shape.",
      origin: "Handcrafted in Milan, Italy",
      features: [
        "Ergonomically designed internal arch support",
        "Ultra-smooth kidskin interior lining",
        "Timeless, elegant pointed toe design"
      ]
    },
    reviews: [],
    isBestseller: false,
    isNew: false
  },
  {
    id: 17,
    name: "Lavender Satin Mule",
    tagline: "Lazy Luxury",
    category: "Limited Edition",
    price: 790,
    originalPrice: 790,
    rating: 4.6,
    reviewsCount: 22,
    sizes: [36, 37, 38, 39, 40, 41],
    colors: ["Soft Lavender", "Emerald Green"],
    images: [
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596702990243-7f28741362e4?q=80&w=800&auto=format&fit=crop"
    ],
    description: "An effortless slip-on mule in premium silk satin, featuring a contemporary square toe, a tapered glass-like acrylic heel, and a delicate lavender bow embellished with crystal clusters.",
    details: {
      material: "Silk Satin Upper, Lucite Acrylic Heel, Leather Sole",
      heelHeight: "85mm / 3.3 inches",
      fit: "Fits true to size.",
      origin: "Handcrafted in Venice, Italy",
      features: [
        "Modern architectural Lucite translucent heel",
        "Crystal-center double satin bow element",
        "Easy slip-on mule structure with structured side walls"
      ]
    },
    reviews: [],
    isBestseller: false,
    isNew: true
  },
  {
    id: 18,
    name: "Crystal Cascade Heel",
    tagline: "Cascade of Light",
    category: "Limited Edition",
    price: 1350,
    originalPrice: 1350,
    rating: 5.0,
    reviewsCount: 19,
    sizes: [36, 37, 38, 39, 40],
    colors: ["Crystal Silver", "Gold Essence"],
    images: [
      "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579298245158-33e8f568f7d3?q=80&w=800&auto=format&fit=crop"
    ],
    description: "An exceptional piece featuring premium silver strands woven with crystals that drape around the ankle and fall in cascades over the heel counter. Only 100 pairs handcrafted globally.",
    details: {
      material: "Satin, Metal mesh, Diamond-cut glass crystal strands",
      heelHeight: "105mm / 4.1 inches",
      fit: "Fits true to size.",
      origin: "Handcrafted in Florence, Italy",
      features: [
        "Genuine draping crystal fringe detailing",
        "Satin-covered leather heel core",
        "Numbered brass plate inlay on the outsole",
        "Includes velvet chest display packaging"
      ]
    },
    reviews: [],
    isBestseller: false,
    isNew: true
  },
  {
    id: 19,
    name: "Lilac Blossom Pump",
    tagline: "Spring Whisper",
    category: "Bridal Luxury",
    price: 890,
    originalPrice: 890,
    rating: 4.8,
    reviewsCount: 29,
    sizes: [36, 37, 38, 39, 40, 41],
    colors: ["Soft Lilac", "Pristine White"],
    images: [
      "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Beautifully suited for bridal events or high teas, this pump is crafted from sheer lilac lace overlay with leather-backed floral cutouts adorning the toe box and low slingback.",
    details: {
      material: "Embroidered Lace Netting, Nappa Leather trims, Kidskin sole",
      heelHeight: "85mm / 3.3 inches",
      fit: "Fits true to size.",
      origin: "Handcrafted in Naples, Italy",
      features: [
        "Sheer floral embroidery details",
        "Gently pointed toe with leather cap overlay",
        "Extra cushioned heel strike pad"
      ]
    },
    reviews: [],
    isBestseller: false,
    isNew: false
  },
  {
    id: 20,
    name: "Serenade Violet Heel",
    tagline: "Serenade of Senses",
    category: "Designer Stilettos",
    price: 940,
    originalPrice: 940,
    rating: 4.7,
    reviewsCount: 33,
    sizes: [37, 38, 39, 40],
    colors: ["Orchid Violet", "Jet Black"],
    images: [
      "https://images.unsplash.com/photo-1581089781785-603411fa81e5?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596702990243-7f28741362e4?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Sleek and provocative, the Serenade Violet features high-cut side cutouts in a striking orchid-violet patent leather shell. The sculptural heel is finished with a golden chrome plating that screams luxury.",
    details: {
      material: "Patent Calf Leather Upper, Metallic Gold Chrome Coated ABS Heel",
      heelHeight: "100mm / 3.9 inches",
      fit: "Fits true to size.",
      origin: "Handcrafted in Milan, Italy",
      features: [
        "Distinctive double side d'Orsay cutouts",
        "Reflective golden metallic chrome heel post",
        "Specially tanned purple-edge leather sole"
      ]
    },
    reviews: [],
    isBestseller: false,
    isNew: false
  }
];

// Export for module/script usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { products };
}
