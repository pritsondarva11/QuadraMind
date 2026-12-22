export const COLOR_PALETTE = {
  White: "#F8FAFC",
  Black: "#1F2937",
  Navy: "#1E3A5F",
  Beige: "#D6C5B3",
  Grey: "#6B7280",
  Brown: "#7C4A2D",
  Blue: "#2563EB",
  Olive: "#4B5320",
  Maroon: "#881337",
  Silver: "#CBD5E1",
};

export const products = [
  // ================= TOPS =================
  {
    id: 1,
    name: "Slim Fit Pure Cotton Formal Shirt",
    brand: "Louis Philippe",
    category: "Top",
    occasion: "Office",
    price: 1699,
    originalPrice: 2599,
    rating: 4.5,
    reviews: 342,
    sizes: ["S", "M", "L", "XL"],
    fitType: "Slim",
    color: "White",
    colors: ["White", "Blue", "Navy"],
    fabric: "100% Cotton",
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=600&q=80",
    icon: "👔",
  },
  {
    id: 2,
    name: "Relaxed Fit Cotton Oversized T-Shirt",
    brand: "Roadster",
    category: "Top",
    occasion: "Casual",
    price: 699,
    originalPrice: 1299,
    rating: 4.4,
    reviews: 518,
    sizes: ["M", "L", "XL"],
    fitType: "Relaxed",
    color: "Black",
    colors: ["Black", "White", "Olive"],
    fabric: "220 GSM Cotton",
    tag: "Trending",
    image:
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80",
    icon: "👕",
  },
  {
    id: 3,
    name: "Silk Blend Mandarin Collar Kurta",
    brand: "Manyavar",
    category: "Top",
    occasion: "Ethnic",
    price: 2499,
    originalPrice: 3499,
    rating: 4.7,
    reviews: 215,
    sizes: ["S", "M", "L", "XL"],
    fitType: "Regular",
    color: "Beige",
    colors: ["Beige", "Maroon", "Navy"],
    fabric: "Silk Blend",
    tag: "Festive Pick",
    image:
      "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=600&q=80",
    icon: "🥻",
  },
  {
    id: 4,
    name: "Single-Breasted Slim Party Blazer",
    brand: "Snitch",
    category: "Top",
    occasion: "Party",
    price: 3499,
    originalPrice: 4999,
    rating: 4.6,
    reviews: 128,
    sizes: ["S", "M", "L", "XL"],
    fitType: "Slim",
    color: "Navy",
    colors: ["Navy", "Black", "Maroon"],
    fabric: "Textured Viscose",
    tag: "Top Rated",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
    icon: "🧥",
  },

  // ================= BOTTOMS =================
  {
    id: 5,
    name: "511 Slim Tapered Stretch Jeans",
    brand: "Levi's",
    category: "Bottom",
    occasion: "Casual",
    price: 2199,
    originalPrice: 3199,
    rating: 4.6,
    reviews: 490,
    sizes: ["S", "M", "L", "XL"],
    fitType: "Regular",
    color: "Blue",
    colors: ["Blue", "Black", "Grey"],
    fabric: "Stretch Denim",
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
    icon: "👖",
  },
  {
    id: 6,
    name: "Smart Slim Fit Formal Trousers",
    brand: "Allen Solly",
    category: "Bottom",
    occasion: "Office",
    price: 1599,
    originalPrice: 2399,
    rating: 4.5,
    reviews: 212,
    sizes: ["S", "M", "L"],
    fitType: "Slim",
    color: "Grey",
    colors: ["Grey", "Black", "Beige"],
    fabric: "Poly-Viscose Blend",
    tag: "Office Essential",
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80",
    icon: "👖",
  },
  {
    id: 7,
    name: "Tailored Slim Chinos",
    brand: "H&M",
    category: "Bottom",
    occasion: "Party",
    price: 1799,
    originalPrice: 2499,
    rating: 4.5,
    reviews: 164,
    sizes: ["M", "L", "XL"],
    fitType: "Slim",
    color: "Black",
    colors: ["Black", "Navy", "Beige"],
    fabric: "Cotton Twill",
    tag: "New Season",
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=600&q=80",
    icon: "👖",
  },
  {
    id: 8,
    name: "Relaxed Cotton Silk Churidar Pyjama",
    brand: "Manyavar",
    category: "Bottom",
    occasion: "Ethnic",
    price: 999,
    originalPrice: 1499,
    rating: 4.4,
    reviews: 145,
    sizes: ["S", "M", "L", "XL"],
    fitType: "Relaxed",
    color: "Beige",
    colors: ["Beige", "White", "Black"],
    fabric: "Cotton Silk",
    tag: "Festive",
    image:
      "https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&w=600&q=80",
    icon: "👖",
  },

  // ================= FOOTWEAR =================
  {
    id: 9,
    name: "Court Vision Low Everyday Sneakers",
    brand: "Nike",
    category: "Footwear",
    occasion: "Casual",
    price: 3995,
    originalPrice: 4995,
    rating: 4.7,
    reviews: 610,
    sizes: ["S", "M", "L", "XL"],
    fitType: "Regular",
    color: "White",
    colors: ["White", "Black", "Grey"],
    fabric: "Synthetic Leather",
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80",
    icon: "👟",
  },
  {
    id: 10,
    name: "Classic Textured Leather Oxfords",
    brand: "Red Tape",
    category: "Footwear",
    occasion: "Party",
    price: 2299,
    originalPrice: 4599,
    rating: 4.5,
    reviews: 287,
    sizes: ["M", "L", "XL"],
    fitType: "Regular",
    color: "Black",
    colors: ["Black", "Brown"],
    fabric: "Genuine Leather",
    tag: "50% Off Deal",
    image:
      "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=600&q=80",
    icon: "👞",
  },
  {
    id: 11,
    name: "Suede Slip-On Penny Loafers",
    brand: "Rare Rabbit",
    category: "Footwear",
    occasion: "Office",
    price: 2899,
    originalPrice: 3999,
    rating: 4.6,
    reviews: 154,
    sizes: ["S", "M", "L"],
    fitType: "Regular",
    color: "Brown",
    colors: ["Brown", "Black", "Navy"],
    fabric: "Soft Suede",
    tag: "Classic",
    image:
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=600&q=80",
    icon: "👞",
  },

  // ================= ACCESSORIES =================
  {
    id: 12,
    name: "Minimalist Chronograph Steel Watch",
    brand: "Fossil",
    category: "Accessory",
    occasion: "Party",
    price: 4499,
    originalPrice: 6995,
    rating: 4.8,
    reviews: 304,
    sizes: ["S", "M", "L", "XL"],
    fitType: "Regular",
    color: "Silver",
    colors: ["Silver", "Black", "Brown"],
    fabric: "Stainless Steel",
    tag: "Top Rated",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    icon: "⌚",
  },
];

// Live Public Fashion API Feeds (Balanced Myntra-Range Pricing)
const LIVE_API_FEEDS = [
  {
    url: "https://dummyjson.com/products/category/mens-shirts?limit=8",
    category: "Top",
    occasion: "Casual",
    fitType: "Regular",
    icon: "👔",
    colors: ["White", "Blue", "Olive"],
  },
  {
    url: "https://dummyjson.com/products/category/tops?limit=6",
    category: "Top",
    occasion: "Party",
    fitType: "Slim",
    icon: "👕",
    colors: ["Black", "Beige", "Maroon"],
  },
  {
    url: "https://dummyjson.com/products/category/mens-shoes?limit=6",
    category: "Footwear",
    occasion: "Casual",
    fitType: "Regular",
    icon: "👟",
    colors: ["White", "Black", "Brown"],
  },
  {
    url: "https://dummyjson.com/products/category/mens-watches?limit=6",
    category: "Accessory",
    occasion: "Office",
    fitType: "Regular",
    icon: "⌚",
    colors: ["Silver", "Black", "Brown"],
  },
  {
    url: "https://dummyjson.com/products/category/sunglasses?limit=5",
    category: "Accessory",
    occasion: "Casual",
    fitType: "Regular",
    icon: "🕶️",
    colors: ["Black", "Brown", "Silver"],
  },
];

export async function fetchLiveFashionCatalog() {
  const results = await Promise.allSettled(
    LIVE_API_FEEDS.map(async (feed) => {
      const res = await fetch(feed.url);
      if (!res.ok) throw new Error("Feed failed");
      const data = await res.json();

      return (data.products || []).map((p) => {
        const price = Math.min(Math.max(Math.round(p.price * 70), 599), 4499);
        const discountPct = Math.max(15, Math.round(p.discountPercentage || 25));
        const originalPrice = Math.round(price / (1 - discountPct / 100));

        return {
          id: 1000 + p.id,
          name: p.title,
          brand: p.brand || "Myntra Studio",
          category: feed.category,
          occasion: feed.occasion,
          price,
          originalPrice,
          rating: Number((p.rating || 4.4).toFixed(1)),
          reviews: (p.stock || 35) * 4,
          sizes: ["S", "M", "L", "XL"],
          fitType: feed.fitType,
          color: feed.colors[0],
          colors: feed.colors,
          fabric: "Everyday Comfort Blend",
          tag: "Live",
          image: p.thumbnail || (p.images && p.images[0]) || "",
          icon: feed.icon,
          isLive: true,
        };
      });
    })
  );

  const liveItems = results
    .filter((r) => r.status === "fulfilled")
    .flatMap((r) => r.value);

  return [...products, ...liveItems];
}

export default products;