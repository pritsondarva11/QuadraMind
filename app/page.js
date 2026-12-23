"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { loadStore, saveStore } from "./db";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Copy,
  Heart,
  Link2,
  Minus,
  Package,
  Plus,
  RotateCcw,
  Ruler,
  Search,
  Send,
  Shirt,
  ShoppingBag,
  Shuffle,
  Sparkles,
  Star,
  Trash2,
  User,
  X,
} from "lucide-react";

const OCCASIONS = ["casual", "ethnic", "party", "office"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const FIT_PREFERENCES = ["Slim", "Regular", "Relaxed"];
const FEEDBACK_OPTIONS = ["True to Size", "Too Tight", "Too Loose"];

const OCCASION_COPY = {
  casual: "Everyday easy",
  ethnic: "Festive & traditional",
  party: "Night-out ready",
  office: "Sharp for work",
};

const QUICK_PROMPTS = [
  "Office outfit for a man under ₹6,000",
  "Festive look for a woman for Diwali",
  "Party outfit for a woman, something bold",
  "Casual weekend look for a man under ₹4,000",
];

const CATALOG = [
  {
    id: "prod-01",
    name: "Relaxed Fit Cotton Oversized T-Shirt",
    brand: "Roadster",
    gender: "men",
    slot: "top",
    subcategory: "T-Shirts",
    occasions: ["casual"],
    price: 899,
    mrp: 1499,
    rating: 4.4,
    ratingCount: 1240,
    sizes: ["S", "M", "L", "XL", "XXL"],
    color: "Charcoal",
    fitProfile: "Relaxed",
    image_url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "prod-02",
    name: "511 Slim Tapered Stretch Jeans",
    brand: "Levi's",
    gender: "men",
    slot: "bottom",
    subcategory: "Jeans",
    occasions: ["casual", "party"],
    price: 2499,
    mrp: 3599,
    rating: 4.5,
    ratingCount: 980,
    sizes: ["S", "M", "L", "XL"],
    color: "Indigo",
    fitProfile: "Slim",
    image_url: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "prod-03",
    name: "Minimalist Chronograph Steel Watch",
    brand: "Fossil",
    gender: "unisex",
    slot: "accessory",
    subcategory: "Watches",
    occasions: ["office", "party", "casual"],
    price: 3995,
    mrp: 5495,
    rating: 4.7,
    ratingCount: 612,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    color: "Silver",
    fitProfile: "Regular",
    image_url: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "prod-04",
    name: "Court Vision Low Everyday Sneakers",
    brand: "Nike",
    gender: "unisex",
    slot: "footwear",
    subcategory: "Sneakers",
    occasions: ["casual", "party"],
    price: 3495,
    mrp: 4995,
    rating: 4.6,
    ratingCount: 1850,
    sizes: ["S", "M", "L", "XL"],
    color: "White",
    fitProfile: "Regular",
    image_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "prod-05",
    name: "Tailored Oxford Formal Shirt",
    brand: "Allen Solly",
    gender: "men",
    slot: "top",
    subcategory: "Shirts",
    occasions: ["office", "casual"],
    price: 1699,
    mrp: 2499,
    rating: 4.5,
    ratingCount: 740,
    sizes: ["S", "M", "L", "XL", "XXL"],
    color: "Sky Blue",
    fitProfile: "Regular",
    image_url: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "prod-06",
    name: "Pleated Tailored Formal Trousers",
    brand: "Van Heusen",
    gender: "men",
    slot: "bottom",
    subcategory: "Trousers",
    occasions: ["office"],
    price: 1899,
    mrp: 2799,
    rating: 4.4,
    ratingCount: 510,
    sizes: ["S", "M", "L", "XL"],
    color: "Navy",
    fitProfile: "Regular",
    image_url: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "prod-07",
    name: "Classic Leather Derby Shoes",
    brand: "Louis Philippe",
    gender: "men",
    slot: "footwear",
    subcategory: "Formal Shoes",
    occasions: ["office", "party"],
    price: 2199,
    mrp: 3499,
    rating: 4.5,
    ratingCount: 430,
    sizes: ["S", "M", "L", "XL"],
    color: "Brown",
    fitProfile: "Regular",
    image_url: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "prod-08",
    name: "Embroidered Silk Festive Kurta",
    brand: "Manyavar",
    gender: "men",
    slot: "top",
    subcategory: "Kurtas",
    occasions: ["ethnic"],
    price: 2799,
    mrp: 3999,
    rating: 4.7,
    ratingCount: 890,
    sizes: ["S", "M", "L", "XL", "XXL"],
    color: "Maroon",
    fitProfile: "Regular",
        image_url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 400'><rect width='300' height='400' fill='%23f5f5f6'/><path d='M120 60L90 75L45 200L75 212L105 135L90 350H210L195 135L225 212L255 200L210 75L180 60L150 80Z' fill='%23800020'/><path d='M150 80V190' stroke='%23d4af37' stroke-width='6'/></svg>",
  },
  {
    id: "prod-09",
    name: "Ivory Raw Silk Churidar Pyjama",
    brand: "Fabindia",
    gender: "men",
    slot: "bottom",
    subcategory: "Ethnic Bottoms",
    occasions: ["ethnic"],
    price: 1199,
    mrp: 1699,
    rating: 4.3,
    ratingCount: 320,
    sizes: ["S", "M", "L", "XL"],
    color: "Ivory",
    fitProfile: "Regular",
    image_url: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "prod-10",
    name: "Zari Woven Festive Anarkali Kurta",
    brand: "Biba",
    gender: "women",
    slot: "top",
    subcategory: "Kurtas",
    occasions: ["ethnic"],
    price: 2599,
    mrp: 3999,
    rating: 4.8,
    ratingCount: 1120,
    sizes: ["XS", "S", "M", "L", "XL"],
    color: "Magenta",
    fitProfile: "Regular",
    image_url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "prod-11",
    name: "Gold Foil Printed Palazzo Pants",
    brand: "Biba",
    gender: "women",
    slot: "bottom",
    subcategory: "Palazzos",
    occasions: ["ethnic", "casual"],
    price: 1199,
    mrp: 1799,
    rating: 4.5,
    ratingCount: 640,
    sizes: ["XS", "S", "M", "L", "XL"],
    color: "Gold",
    fitProfile: "Relaxed",
    image_url: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "prod-12",
    name: "Kundan Pearl Statement Jhumkas",
    brand: "Zaveri Pearls",
    gender: "women",
    slot: "accessory",
    subcategory: "Jewellery",
    occasions: ["ethnic", "party"],
    price: 799,
    mrp: 1499,
    rating: 4.6,
    ratingCount: 910,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    color: "Gold",
    fitProfile: "Regular",
    image_url: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "prod-13",
    name: "Satin Draped Bold Party Corset Top",
    brand: "Zara",
    gender: "women",
    slot: "top",
    subcategory: "Tops",
    occasions: ["party"],
    price: 2299,
    mrp: 3299,
    rating: 4.6,
    ratingCount: 530,
    sizes: ["XS", "S", "M", "L"],
    color: "Crimson",
    fitProfile: "Slim",
    image_url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "prod-14",
    name: "High-Waist Faux Leather Mini Skirt",
    brand: "Mango",
    gender: "women",
    slot: "bottom",
    subcategory: "Skirts",
    occasions: ["party"],
    price: 1999,
    mrp: 2999,
    rating: 4.5,
    ratingCount: 410,
    sizes: ["XS", "S", "M", "L"],
    color: "Black",
    fitProfile: "Slim",
    image_url: "https://images.unsplash.com/photo-1582142306909-195724d33ffc?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "prod-15",
    name: "Metallic Stiletto Strappy Heels",
    brand: "Steve Madden",
    gender: "women",
    slot: "footwear",
    subcategory: "Heels",
    occasions: ["party", "ethnic"],
    price: 2699,
    mrp: 3999,
    rating: 4.6,
    ratingCount: 495,
    sizes: ["XS", "S", "M", "L"],
    color: "Champagne",
    fitProfile: "Regular",
    image_url: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "prod-16",
    name: "Structured Workwear Blazer",
    brand: "H&M",
    gender: "women",
    slot: "top",
    subcategory: "Blazers",
    occasions: ["office", "party"],
    price: 2899,
    mrp: 3999,
    rating: 4.5,
    ratingCount: 680,
    sizes: ["XS", "S", "M", "L", "XL"],
    color: "Beige",
    fitProfile: "Regular",
    image_url: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&q=80&auto=format&fit=crop",
  },
];

CATALOG.forEach((p) => {
  if (p.slot === "accessory") p.sizes = ["Free Size"];
  if (p.slot === "footwear") p.sizes = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"];
});

const titleCase = (s) =>
  s
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");

const formatINR = (amount) =>
  `₹${(Number.isFinite(amount) ? Math.max(0, amount) : 0).toLocaleString("en-IN")}`;

function calculateSize(profile) {
  const rawHeight = Number(profile.heightCm);
  const rawWeight = Number(profile.weightKg);
  const heightCm = Math.min(220, Math.max(130, Number.isFinite(rawHeight) && rawHeight > 0 ? rawHeight : 172));
  const weightKg = Math.min(160, Math.max(35, Number.isFinite(rawWeight) && rawWeight > 0 ? rawWeight : 68));
  const bmi = Number((weightKg / ((heightCm / 100) * (heightCm / 100))).toFixed(1));
  const score = weightKg * 0.72 + (heightCm - 150) * 0.45;

  let baseIdx = 2;
  if (score < 45) baseIdx = 0;
  else if (score < 54) baseIdx = 1;
  else if (score < 64) baseIdx = 2;
  else if (score < 74) baseIdx = 3;
  else if (score < 85) baseIdx = 4;
  else baseIdx = 5;

  let idx = baseIdx;
  if (profile.preferredFit === "Relaxed" && score >= 62 && baseIdx < 5) idx = baseIdx + 1;
  else if (profile.preferredFit === "Slim" && score <= 56 && baseIdx > 0) idx = baseIdx - 1;

  const recommendedSize = SIZES[idx] || "M";
  const centers = [40, 49.5, 59, 69, 79.5, 92];
  const center = centers[baseIdx] || 59;
  const confidence = Math.max(
    82,
    Math.min(97, Math.round(96 - Math.min(12, Math.abs(score - center) * 1.1)))
  );

  return {
    recommendedSize,
    confidence,
    bmi,
    note: `BMI ${bmi} — Size ${recommendedSize} gives a clean ${profile.preferredFit.toLowerCase()} drape.`,
  };
}

// Sample data: how much bigger (+) or smaller (-) each brand's chest runs, in inches.
const BRAND_OFFSET = {
  Roadster: 0, "Allen Solly": -1, "Van Heusen": 0, Manyavar: 1,
  Biba: 0, Zara: -2, "H&M": -1,
};
const CHEST = [34, 36, 38, 40, 42, 44];

// Fit Twin: find the size that measures closest to a top the buyer already loves.
function findFitTwin(product, profile) {
  const { twinBrand, twinSize } = profile;
  if (product.slot !== "top" || !twinBrand || !twinSize) return null;
  const target = CHEST[SIZES.indexOf(twinSize)] + BRAND_OFFSET[twinBrand];
  const gap = (size) =>
    Math.abs(CHEST[SIZES.indexOf(size)] + (BRAND_OFFSET[product.brand] || 0) - target);
  // On a tie the later (larger) size wins.
  const size = product.sizes.reduce((best, s) => (gap(s) <= gap(best) ? s : best));
  const confidence = gap(size) === 0 ? 96 : gap(size) === 1 ? 90 : 65;
  return { size, confidence, twin: `Matched to your ${twinBrand} ${twinSize}` };
}

function getProductFit(product, profile) {
  const twin = findFitTwin(product, profile);
  if (twin) return twin;
  if (product.slot === "accessory") return { size: "Free Size", confidence: 100 };
  if (product.slot === "footwear") return { size: `UK ${profile.shoeSize || 8}`, confidence: 90 };

  const isBottom = product.slot === "bottom";
  const body = Number(isBottom ? profile.waist : profile.chest);
  const base = calculateSize(profile);
  let index = SIZES.indexOf(base.recommendedSize);
  let confidence = base.confidence - 10;

  if (body) {
    const limits = isBottom ? [28, 30, 32, 34, 36, 38] : [34, 36, 38, 40, 42, 44];
    index = limits.findIndex((limit) => body <= limit);
    confidence = 95;
    if (index === -1) {
      index = limits.length - 1;
      confidence = 60;
    }
    const roomier =
      profile.preferredFit === "Relaxed" ||
      (product.fitProfile === "Slim" && profile.preferredFit !== "Slim");
    if (roomier) index = Math.min(index + 1, limits.length - 1);
  }

  const wanted = SIZES[index];
  if (product.sizes.includes(wanted)) return { size: wanted, confidence };
  const tooBig = index > SIZES.indexOf(product.sizes[0]);
  return { size: product.sizes[tooBig ? product.sizes.length - 1 : 0], confidence: 60 };
}

function runStylistEngine(prompt) {
  const text = prompt.toLowerCase();
  let gender = "all";
  if (/\b(woman|women|female|girl|her|lady)\b/.test(text)) gender = "women";
  else if (/\b(man|men|male|boy|him|guy)\b/.test(text)) gender = "men";

  let occasion = "all";
  if (/\b(office|work|formal|meeting|corporate)\b/.test(text)) occasion = "office";
  else if (/\b(ethnic|diwali|festive|wedding|shaadi|traditional|kurta)\b/.test(text)) occasion = "ethnic";
  else if (/\b(party|night|bold|club|date|cocktail)\b/.test(text)) occasion = "party";
  else if (/\b(casual|weekend|everyday|brunch|college)\b/.test(text)) occasion = "casual";

  let budget = null;
  const match = text.match(/(?:under|below|within|budget|max|₹|rs\.?)\s*₹?\s*([\d,]+)/i);
  if (match && match[1]) {
    const parsed = parseInt(match[1].replace(/,/g, ""), 10);
    if (!Number.isNaN(parsed) && parsed >= 500) budget = parsed;
  }

  const byGender = (p) => gender === "all" || p.gender === gender || p.gender === "unisex";
  const byOcc = (p) => occasion === "all" || p.occasions.includes(occasion);
  const filtered = CATALOG.filter((p) => byGender(p) && byOcc(p));
  const pool = filtered.length >= 2 ? filtered : CATALOG.filter(byGender);

  const tops = pool.filter((p) => p.slot === "top").sort((a, b) => a.price - b.price);
  const bottoms = pool.filter((p) => p.slot === "bottom").sort((a, b) => a.price - b.price);
  const extras = pool
    .filter((p) => p.slot === "footwear" || p.slot === "accessory")
    .sort((a, b) => a.price - b.price);

  const looks = [];
  const count = Math.min(2, tops.length);
  for (let i = 0; i < count; i++) {
    const top = tops[i];
    const bottom = bottoms.length > 0 ? bottoms[i % bottoms.length] || null : null;
    if (!top || !bottom) continue;

    let extra = null;
    if (budget !== null) {
      const rem = budget - (top.price + bottom.price);
      extra = extras.find((e) => e.price <= rem) || null;
    } else if (extras.length > 0) {
      extra = extras[i % extras.length] || null;
    }

    const items = extra ? [top, bottom, extra] : [top, bottom];
    const occLabel = occasion !== "all" ? occasion : top.occasions[0] || "casual";
    looks.push({
      id: `look-${i}-${top.id}`,
      title: `${titleCase(occLabel)} Look #${i + 1}`,
      reason: `${top.brand} ${top.subcategory} + ${bottom.brand} ${bottom.subcategory}${
        extra ? ` + ${extra.brand} ${extra.subcategory}` : ""
      }.`,
      items,
      totalPrice: items.reduce((s, x) => s + x.price, 0),
    });
  }

  return {
    summary:
      looks.length > 0
        ? `Curated ${looks.length} complete ${occasion === "all" ? "versatile" : occasion} look${
            looks.length > 1 ? "s" : ""
          }${budget ? ` under ${formatINR(budget)}` : ""}.`
        : "No exact combination found for that filter. Try a broader prompt or higher budget.",
    looks,
  };
}

export default function MyntraFitLoopApp() {
  const [view, setView] = useState("home");
  const [userName, setUserName] = useState("Prit Sondarva");
  const [isSignedIn, setIsSignedIn] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const [navSearch, setNavSearch] = useState("");
  const [toast, setToast] = useState(null);

  const [fitProfile, setFitProfile] = useState({
    heightCm: 172,
    weightKg: 68,
    preferredFit: "Regular",
  });

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [genderFilter, setGenderFilter] = useState("all");
  const [occasionFilter, setOccasionFilter] = useState("all");
  const [sizeFilter, setSizeFilter] = useState("all");
  const [brandFilter, setBrandFilter] = useState("all");
  const [maxPrice, setMaxPrice] = useState("");

  const [outfit, setOutfit] = useState({
    top: null,
    bottom: null,
    footwear: null,
    accessory: null,
  });
  const [activeSlot, setActiveSlot] = useState("top");
  const [lookName, setLookName] = useState("");
  const [builderGender, setBuilderGender] = useState("all");

  const [stylistInput, setStylistInput] = useState("");
  const [stylistResult, setStylistResult] = useState(null);

  const [savedOutfits, setSavedOutfits] = useState(() => [
    {
      id: "seed-1",
      name: CATALOG[2].name,
      items: [CATALOG[2]],
      totalPrice: CATALOG[2].price,
    },
    {
      id: "seed-2",
      name: `${CATALOG[0].name} + ${CATALOG[1].name} + ${CATALOG[3].name}`,
      items: [CATALOG[0], CATALOG[1], CATALOG[3]],
      totalPrice: CATALOG[0].price + CATALOG[1].price + CATALOG[3].price,
    },
  ]);

  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [recentOrder, setRecentOrder] = useState(null);
  const [sizingIssues, setSizingIssues] = useState([
    { productId: "prod-01", productName: "Relaxed Fit Cotton Oversized T-Shirt", issue: "Too Loose", count: 1 },
    { productId: "prod-02", productName: "511 Slim Tapered Stretch Jeans", issue: "Too Tight", count: 1 },
    { productId: "prod-04", productName: "Court Vision Low Everyday Sneakers", issue: "True to Size", count: 2 },
  ]);

    const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadStore()
      .then((data) => {
        if (data) {
          setSavedOutfits(data.savedOutfits || []);
          setOrders(data.orders || []);
          setSizingIssues(data.sizingIssues || []);
        }
        setLoaded(true);
      })
      .catch((err) => console.error("Load failed", err));
  }, []);

  useEffect(() => {
    if (!loaded) return;
    saveStore({ savedOutfits, orders, sizingIssues }).catch((err) =>
      console.error("Save failed", err)
    );
  }, [savedOutfits, orders, sizingIssues, loaded]);
  const dropdownRef = useRef(null);
  const showToast = (msg) => setToast(msg);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const close = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const t = params.get("top");
    const b = params.get("bottom");
    const f = params.get("footwear");
    const a = params.get("accessory");
    if (t || b || f || a) {
      setOutfit({
        top: CATALOG.find((p) => p.id === t) || null,
        bottom: CATALOG.find((p) => p.id === b) || null,
        footwear: CATALOG.find((p) => p.id === f) || null,
        accessory: CATALOG.find((p) => p.id === a) || null,
      });
      setView("lookbook");
    }
  }, []);

  const sizeRec = useMemo(() => calculateSize(fitProfile), [fitProfile]);
  const subcategories = useMemo(() => Array.from(new Map(CATALOG.map((p) => [p.subcategory, p])).values()), []);
  const brands = useMemo(() => Array.from(new Set(CATALOG.map((p) => p.brand))).sort(), []);
  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const maxP = maxPrice ? Number(maxPrice) : null;
    return CATALOG.filter((p) => {
      if (q && !`${p.name} ${p.brand} ${p.subcategory} ${p.color}`.toLowerCase().includes(q)) return false;
      if (category !== "all" && p.subcategory !== category) return false;
      if (genderFilter !== "all" && p.gender !== genderFilter && p.gender !== "unisex") return false;
      if (occasionFilter !== "all" && !p.occasions.includes(occasionFilter)) return false;
      if (sizeFilter !== "all" && !p.sizes.includes(sizeFilter)) return false;
      if (brandFilter !== "all" && p.brand !== brandFilter) return false;
      if (maxP !== null && !Number.isNaN(maxP) && maxP > 0 && p.price > maxP) return false;
      return true;
    });
  }, [query, category, genderFilter, occasionFilter, sizeFilter, brandFilter, maxPrice]);

  const selectedOutfitItems = [
    outfit.top,
    outfit.bottom,
    outfit.footwear,
    outfit.accessory,
  ].filter(Boolean);

  const outfitTotal = selectedOutfitItems.reduce((s, i) => s + i.price, 0);

  const openCatalogWith = (opts = {}) => {
    setQuery(opts.q || "");
    setGenderFilter(opts.gender || "all");
    setOccasionFilter(opts.occasion || "all");
    setCategory(opts.sub || "all");
    setBrandFilter(opts.brand || "all");
    setSizeFilter("all");
    setMaxPrice("");
    setView("products");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const addToCart = (product, size) => {
    const chosen =
      size || (product.sizes.includes(sizeRec.recommendedSize) ? sizeRec.recommendedSize : product.sizes[0] || "M");
    setCart((prev) => {
      const exists = prev.find((i) => i.product.id === product.id && i.size === chosen);
      if (exists) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === chosen ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, size: chosen, quantity: 1 }];
    });
    showToast(`Added ${product.name} (${chosen}) to bag`);
  };

  const addMultipleToCart = (products) => {
    if (!products.length) return;
    setCart((prev) => {
      const next = [...prev];
      for (const product of products) {
        const chosen = getProductFit(product, fitProfile).size;
        const idx = next.findIndex((i) => i.product.id === product.id && i.size === chosen);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({ product, size: chosen, quantity: 1 });
        }
      }
      return next;
    });
    showToast(`Added ${products.length} items to bag`);
  };

  const saveCurrentOutfit = (customName) => {
    if (!selectedOutfitItems.length) return;
    const name = (customName && customName.trim()) || selectedOutfitItems.map((i) => i.name).join(" + ");
    setSavedOutfits((prev) => [
      { id: `outfit-${Date.now()}`, name, items: selectedOutfitItems, totalPrice: outfitTotal },
      ...prev,
    ]);
    setLookName("");
    showToast(`Saved "${name}"`);
  };

  const copyShareLink = async () => {
    if (!selectedOutfitItems.length || typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (outfit.top) params.set("top", outfit.top.id);
    if (outfit.bottom) params.set("bottom", outfit.bottom.id);
    if (outfit.footwear) params.set("footwear", outfit.footwear.id);
    if (outfit.accessory) params.set("accessory", outfit.accessory.id);
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast("Shareable outfit link copied!");
    } catch {
      showToast("Outfit link ready");
    }
  };

  const surpriseOutfit = () => {
    const pool = CATALOG.filter(
      (p) => builderGender === "all" || p.gender === builderGender || p.gender === "unisex"
    );
    const pick = (slot) => {
      const list = pool.filter((p) => p.slot === slot);
      if (!list.length) return null;
      return list[Math.floor(Math.random() * list.length)] || null;
    };
    setOutfit({
      top: pick("top"),
      bottom: pick("bottom"),
      footwear: pick("footwear"),
      accessory: pick("accessory"),
    });
    showToast("Generated a surprise outfit!");
  };

  const aiCompleteOutfit = () => {
    const anchor = outfit.top || outfit.bottom || outfit.footwear || outfit.accessory;
    const occ = (anchor && anchor.occasions[0]) || "casual";
    const gen =
      anchor && anchor.gender !== "unisex" ? anchor.gender : builderGender === "all" ? "men" : builderGender;
    const match = (slot) =>
      CATALOG.find(
        (p) => p.slot === slot && p.occasions.includes(occ) && (p.gender === gen || p.gender === "unisex")
      ) ||
      CATALOG.find((p) => p.slot === slot && (p.gender === gen || p.gender === "unisex")) ||
      null;
    setOutfit((prev) => ({
      top: prev.top || match("top"),
      bottom: prev.bottom || match("bottom"),
      footwear: prev.footwear || match("footwear"),
      accessory: prev.accessory || match("accessory"),
    }));
    showToast(`AI completed your ${occ} look!`);
  };

  const placeOrder = () => {
    if (!cart.length) return;
    const order = {
      id: `MYN-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleString(),
      totalPrice: cart.reduce((s, i) => s + i.product.price * i.quantity, 0),
      items: cart.map((c) => ({ product: c.product, size: c.size, quantity: c.quantity })),
    };
    setOrders((prev) => [order, ...prev]);
    setRecentOrder(order);
    setCart([]);
    showToast(`Order ${order.id} placed!`);
  };

  const submitFeedback = (orderId, productId, feedback) => {
    const targetOrder =
      orders.find((o) => o.id === orderId) || (recentOrder && recentOrder.id === orderId ? recentOrder : null);
    const prevItem = targetOrder && targetOrder.items.find((it) => it.product.id === productId);
    const previousFeedback = prevItem && prevItem.feedback;
    if (previousFeedback === feedback) return;

    setOrders((prev) =>
      prev.map((o) =>
        o.id !== orderId
          ? o
          : {
              ...o,
              items: o.items.map((it) => (it.product.id === productId ? { ...it, feedback } : it)),
            }
      )
    );
    setRecentOrder((prev) =>
      prev && prev.id === orderId
        ? {
            ...prev,
            items: prev.items.map((it) => (it.product.id === productId ? { ...it, feedback } : it)),
          }
        : prev
    );
    const foundProd = CATALOG.find((p) => p.id === productId);
    const productName = (foundProd && foundProd.name) || "Product";
    setSizingIssues((prev) => {
      let next = prev
        .map((r) =>
          previousFeedback && r.productId === productId && r.issue === previousFeedback
            ? { ...r, count: r.count - 1 }
            : r
        )
        .filter((r) => r.count > 0);

      const exists = next.find((r) => r.productId === productId && r.issue === feedback);
      if (exists) {
        next = next.map((r) =>
          r.productId === productId && r.issue === feedback ? { ...r, count: r.count + 1 } : r
        );
      } else {
        next = [{ productId, productName, issue: feedback, count: 1 }, ...next];
      }
      return next;
    });
    showToast(`Recorded "${feedback}" in Store Insights`);
  };

  const renderSizeAdvisor = (compact = false) => (
    <div className="rounded-xl border border-[#EAEAEC] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF0F5] text-[#FF3F6C]">
            <Ruler className="h-4 w-4" />
          </span>
          <h2 className="text-base font-extrabold text-[#282C3F]">Size advisor</h2>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" /> {sizeRec.confidence}% confidence
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-semibold text-[#696E79]">Height (cm)</label>
          <input
            type="number"
            min={130}
            max={220}
            value={fitProfile.heightCm || ""}
            onChange={(e) => setFitProfile({ ...fitProfile, heightCm: Number(e.target.value) })}
            className="mt-1 w-full rounded-md border border-[#EAEAEC] px-3 py-2 text-sm font-semibold focus:border-[#FF3F6C] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#696E79]">Weight (kg)</label>
          <input
            type="number"
            min={35}
            max={160}
            value={fitProfile.weightKg || ""}
            onChange={(e) => setFitProfile({ ...fitProfile, weightKg: Number(e.target.value) })}
            className="mt-1 w-full rounded-md border border-[#EAEAEC] px-3 py-2 text-sm font-semibold focus:border-[#FF3F6C] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#696E79]">Fit</label>
          <select
            value={fitProfile.preferredFit}
            onChange={(e) => setFitProfile({ ...fitProfile, preferredFit: e.target.value })}
            className="mt-1 w-full rounded-md border border-[#EAEAEC] bg-white px-2.5 py-2 text-sm font-semibold focus:border-[#FF3F6C] focus:outline-none"
          >
            {FIT_PREFERENCES.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-3 rounded-lg border border-[#FF3F6C] p-3">
        <p className="text-sm font-bold">Fit Twin: which top already fits you well?</p>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {[
            ["twinBrand", "Brand", Object.keys(BRAND_OFFSET)],
            ["twinSize", "Size", SIZES],
          ].map(([key, label, options]) => (
            <select
              key={key}
              aria-label={label}
              value={fitProfile[key] || ""}
              onChange={(e) => setFitProfile({ ...fitProfile, [key]: e.target.value })}
              className="rounded-md border border-[#EAEAEC] bg-white px-2.5 py-2 text-sm font-semibold"
            >
              <option value="">{label}</option>
              {options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          ))}
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {[
          ["chest", "Chest (inch)"],
          ["waist", "Waist (inch)"],
          ["shoeSize", "Shoe size (UK)"],
        ].map(([key, label]) => (
          <div key={key}>
            <label className="block text-xs font-semibold text-[#696E79]">{label}</label>
            <input
              type="number"
              value={fitProfile[key] || ""}
              onChange={(e) => setFitProfile({ ...fitProfile, [key]: Number(e.target.value) })}
              className="mt-1 w-full rounded-md border border-[#EAEAEC] px-3 py-2 text-sm font-semibold"
            />
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-lg bg-[#FFF0F5] p-3.5">
        <p className="text-sm font-semibold">
          Quick estimate (add chest and waist for a better size){" "}
          <span className="ml-1 inline-flex rounded bg-[#FF3F6C] px-2 py-0.5 text-sm font-extrabold text-white">
            {sizeRec.recommendedSize}
          </span>
        </p>
        <p className="mt-1 text-xs font-medium text-[#696E79]">
          Fit confidence {sizeRec.confidence}% (estimate){!compact && ` · ${sizeRec.note}`}
        </p>
      </div>
    </div>
  );

  const renderProductCard = (product) => {
    const fit = getProductFit(product, fitProfile);
        const countOf = (issue) =>
      sizingIssues.find((r) => r.productId === product.id && r.issue === issue)?.count || 0;
    const tight = countOf("Too Tight");
    const loose = countOf("Too Loose");
    const shift = fit.twin ? 0 : tight >= 2 && tight > loose ? 1 : loose >= 2 && loose > tight ? -1 : 0;
    if (shift) {
      const next = product.sizes.indexOf(fit.size) + shift;
      fit.size = product.sizes[next] || fit.size;
    }
    const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
    return (
      <article
        key={product.id}
        className="group flex flex-col overflow-hidden rounded-lg border border-[#EAEAEC] bg-white transition-shadow hover:shadow-lg"
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F5F5F6]">
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded bg-white/95 px-2 py-0.5 text-xs font-bold shadow-sm">
            {product.rating.toFixed(1)}
            <Star className="h-3 w-3 fill-emerald-600 text-emerald-600" />
            <span className="font-normal text-[#696E79]">| {product.ratingCount}</span>
          </span>
          <span className="absolute right-2 top-2 rounded-full bg-[#282C3F]/90 px-2.5 py-1 text-[11px] font-bold text-white">
                        {product.slot === "accessory" || product.slot === "footwear" ? fit.size : `Size ${fit.size} · ${fit.confidence}%`}{shift !== 0 && " · buyer feedback"}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-3">
          <p className="text-xs font-extrabold uppercase tracking-wide">{product.brand}</p>
          <h3 className="mt-0.5 line-clamp-1 text-sm font-medium text-[#696E79]">{product.name}</h3>
          {fit.twin && (
            <p className="mt-1 text-xs font-bold text-emerald-700">{fit.twin}</p>
          )}
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-sm font-extrabold">{formatINR(product.price)}</span>
            <span className="text-xs text-[#696E79] line-through">{formatINR(product.mrp)}</span>
            {discount > 0 && <span className="text-xs font-bold text-orange-500">({discount}% OFF)</span>}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => addToCart(product, fit.size)}
              className="inline-flex items-center justify-center gap-1 rounded-md bg-[#FF3F6C] px-2.5 py-2 text-xs font-bold text-white hover:bg-[#E6335D]"
            >
              <ShoppingBag className="h-3.5 w-3.5" /> Add Bag
            </button>
            <button
              type="button"
              onClick={() => {
                setOutfit((prev) => ({ ...prev, [product.slot]: product }));
                showToast(`Added ${product.name} to Outfit Builder`);
              }}
              className="inline-flex items-center justify-center gap-1 rounded-md border border-[#EAEAEC] px-2.5 py-2 text-xs font-bold hover:border-[#FF3F6C] hover:text-[#FF3F6C]"
            >
              <Plus className="h-3.5 w-3.5" /> Outfit
            </button>
          </div>
        </div>
      </article>
    );
  };

  const avatarInitial = (userName[0] || "D").toUpperCase();

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#282C3F]">
      <header className="sticky top-0 z-40 border-b border-[#EAEAEC] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <button type="button" onClick={() => setView("home")} className="flex shrink-0 items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF3F6C] text-lg font-black text-white">
              F
            </span>
            <span className="text-xl font-extrabold tracking-tight">FitLoop</span>
          </button>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              openCatalogWith({ q: navSearch });
            }}
            className="hidden max-w-xl flex-1 sm:block"
          >
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#696E79]" />
              <input
                type="text"
                value={navSearch}
                onChange={(e) => setNavSearch(e.target.value)}
                placeholder="Search for products, brands and more"
                className="w-full rounded-md bg-[#F5F5F6] py-2.5 pl-10 pr-4 text-sm placeholder:text-[#696E79] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF3F6C]/30"
              />
            </div>
          </form>

          <div className="flex items-center gap-5">
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((o) => !o)}
                className="flex flex-col items-center gap-0.5 text-xs font-bold hover:text-[#FF3F6C]"
              >
                {isSignedIn ? (
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                    {avatarInitial}
                  </span>
                ) : (
                  <User className="h-6 w-6" />
                )}
                <span>Profile</span>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-lg border border-[#EAEAEC] bg-white p-4 shadow-xl">
                  <div className="space-y-2 border-b border-[#EAEAEC] pb-3 text-sm">
                    <button
                      type="button"
                      onClick={() => {
                        setView("profile");
                        setProfileOpen(false);
                      }}
                      className="block w-full py-1 text-left font-medium hover:text-[#FF3F6C]"
                    >
                      My orders
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setView("profile");
                        setProfileOpen(false);
                      }}
                      className="block w-full py-1 text-left font-medium hover:text-[#FF3F6C]"
                    >
                      Saved outfits & fit profile
                    </button>
                  </div>
                  <div className="mt-3 space-y-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                        {avatarInitial}
                      </span>
                      <span className="text-sm font-bold">{isSignedIn ? userName : "Guest Shopper"}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setView("profile");
                        setProfileOpen(false);
                      }}
                      className="block w-full rounded border border-[#EAEAEC] px-3 py-2 text-center text-xs font-extrabold uppercase tracking-wider hover:border-[#282C3F]"
                    >
                      MANAGE ACCOUNT
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSignedIn((s) => !s);
                        setProfileOpen(false);
                        showToast(isSignedIn ? "Signed out" : `Signed in as ${userName}`);
                      }}
                      className="block w-full py-1 text-left text-xs font-extrabold uppercase tracking-wider text-[#696E79] hover:text-[#FF3F6C]"
                    >
                      {isSignedIn ? "SIGN OUT" : "SIGN IN"}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setRecentOrder(null);
                setView("cart");
              }}
              className="flex flex-col items-center gap-0.5 text-xs font-bold hover:text-[#FF3F6C]"
            >
              <div className="relative">
                <ShoppingBag className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF3F6C] px-1 text-[10px] font-extrabold text-white">
                    {cartCount}
                  </span>
                )}
              </div>
              <span>Bag</span>
            </button>
          </div>
        </div>

        <nav className="border-t border-[#EAEAEC] bg-white">
          <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4">
            <button
              type="button"
              onClick={() => openCatalogWith({ gender: "men" })}
              className={`shrink-0 border-b-2 py-3 text-xs font-extrabold tracking-wider ${
                view === "products" && genderFilter === "men"
                  ? "border-[#FF3F6C]"
                  : "border-transparent hover:text-[#FF3F6C]"
              }`}
            >
              MEN
            </button>
            <button
              type="button"
              onClick={() => openCatalogWith({ gender: "women" })}
              className={`shrink-0 border-b-2 py-3 text-xs font-extrabold tracking-wider ${
                view === "products" && genderFilter === "women"
                  ? "border-[#FF3F6C]"
                  : "border-transparent hover:text-[#FF3F6C]"
              }`}
            >
              WOMEN
            </button>
            <button
              type="button"
              onClick={() => setView("lookbook")}
              className={`flex shrink-0 items-center gap-1.5 border-b-2 py-3 text-xs font-extrabold tracking-wider ${
                view === "lookbook" ? "border-[#FF3F6C]" : "border-transparent hover:text-[#FF3F6C]"
              }`}
            >
              <Shirt className="h-4 w-4 text-[#FF3F6C]" /> OUTFIT BUILDER
            </button>
            <button
              type="button"
              onClick={() => setView("stylist")}
              className={`flex shrink-0 items-center gap-1.5 border-b-2 py-3 text-xs font-extrabold tracking-wider ${
                view === "stylist" ? "border-[#FF3F6C]" : "border-transparent hover:text-[#FF3F6C]"
              }`}
            >
              <Sparkles className="h-4 w-4 text-[#FF3F6C]" /> AI STYLIST
            </button>
            <button
              type="button"
              onClick={() => setView("insights")}
              className={`flex shrink-0 items-center gap-1.5 border-b-2 py-3 text-xs font-extrabold tracking-wider ${
                view === "insights" ? "border-[#FF3F6C]" : "border-transparent hover:text-[#FF3F6C]"
              }`}
            >
              <BarChart3 className="h-4 w-4 text-[#FF3F6C]" /> INSIGHTS
            </button>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        {view === "home" && (
          <div>
            <section className="bg-[#FFF0F5]">
              <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest text-[#FF3F6C]">
                    Fewer returns. Better outfits.
                  </p>
                  <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                    Pair it right. Size it right. Keep what you order.
                  </h1>
                  <p className="mt-4 max-w-lg text-lg text-[#696E79]">
                    {CATALOG.length}+ styles across {brands.length} brands, with an outfit builder and a size advisor
                    that tells you how confident the fit is before you buy.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => openCatalogWith({})}
                      className="inline-flex h-12 items-center gap-2 rounded-md bg-[#FF3F6C] px-6 text-sm font-bold uppercase tracking-wide text-white shadow-sm hover:bg-[#E6335D]"
                    >
                      Shop the collection <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setView("lookbook")}
                      className="inline-flex h-12 items-center rounded-md border border-[#282C3F] bg-white px-6 text-sm font-bold uppercase tracking-wide hover:bg-[#F5F5F6]"
                    >
                      Build an outfit
                    </button>
                  </div>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1200&q=80&auto=format&fit=crop"
                  alt="A complete outfit laid out: shirt, trousers, shoes and a watch"
                  className="aspect-[4/3] w-full rounded-lg object-cover shadow-lg"
                />
              </div>
            </section>

            <div className="mx-auto max-w-7xl space-y-14 px-4 py-12">
              <section className="grid gap-4 md:grid-cols-3">
                {[
                  {
                    target: "lookbook",
                    icon: Shirt,
                    title: "Outfit Builder",
                    text: "Combine a top, a bottom and footwear or an accessory. See the total, save it, share it.",
                  },
                  {
                    target: "profile",
                    icon: Ruler,
                    title: "Size & Fit Advisor",
                    text: "Height, weight and preferred fit in. Recommended size and a confidence score out.",
                  },
                  {
                    target: "stylist",
                    icon: Sparkles,
                    title: "AI Stylist",
                    text: "Tell the stylist the occasion and budget. Get complete looks from our catalog.",
                  },
                ].map(({ target, icon: Icon, title, text }) => (
                  <button
                    key={title}
                    type="button"
                    onClick={() => setView(target)}
                    className="group rounded-lg border border-[#EAEAEC] bg-white p-5 text-left transition-shadow hover:shadow-lg"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF0F5] text-[#FF3F6C]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h2 className="mt-3 flex items-center gap-1 text-lg font-bold">
                      {title} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </h2>
                    <p className="mt-1 text-sm text-[#696E79]">{text}</p>
                  </button>
                ))}
              </section>

              <section>
                <h2 className="text-2xl font-extrabold uppercase tracking-wide">Shop by occasion</h2>
                <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
                  {OCCASIONS.map((occ) => {
                    const cover = CATALOG.find((p) => p.occasions[0] === occ && p.slot === "top");
                    return (
                      <button
                        key={occ}
                        type="button"
                        onClick={() => openCatalogWith({ occasion: occ })}
                        className="group relative overflow-hidden rounded-lg bg-[#F5F5F6] text-left"
                      >
                        {cover && (
                          <img
                            src={cover.image_url}
                            alt={occ}
                            loading="lazy"
                            className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        )}
                        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#282C3F]/85 to-transparent p-4 pt-12 text-white">
                          <span className="block text-xl font-extrabold">{titleCase(occ)}</span>
                          <span className="block text-sm opacity-90">{OCCASION_COPY[occ]}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-extrabold uppercase tracking-wide">Shop by category</h2>
                <div className="-mx-4 mt-5 flex gap-4 overflow-x-auto px-4 pb-2">
                  {subcategories.map((p) => (
                    <button
                      key={p.subcategory}
                      type="button"
                      onClick={() => openCatalogWith({ sub: p.subcategory })}
                      className="w-24 shrink-0 text-center sm:w-28"
                    >
                      <img
                        src={p.image_url}
                        alt={p.subcategory}
                        loading="lazy"
                        className="aspect-square w-full rounded-full border border-[#EAEAEC] object-cover"
                      />
                      <span className="mt-2 block text-sm font-semibold leading-tight">{p.subcategory}</span>
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <div className="flex items-end justify-between gap-4">
                  <h2 className="text-2xl font-extrabold uppercase tracking-wide">Trending now</h2>
                  <button
                    type="button"
                    onClick={() => openCatalogWith({})}
                    className="text-sm font-bold text-[#FF3F6C] hover:underline"
                  >
                    View all
                  </button>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
                  {CATALOG.slice(0, 10).map(renderProductCard)}
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-extrabold uppercase tracking-wide">Brands in store</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {brands.map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => openCatalogWith({ brand })}
                      className="rounded-full border border-[#EAEAEC] px-4 py-2 text-sm font-semibold transition-colors hover:border-[#FF3F6C] hover:text-[#FF3F6C]"
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {view === "products" && (
          <div className="mx-auto max-w-7xl space-y-6 px-4 py-8">
            <section className="rounded-xl border border-[#EAEAEC] bg-white p-4 shadow-sm">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products"
                  className="rounded-md border border-[#EAEAEC] px-3 py-2 text-sm focus:border-[#FF3F6C] focus:outline-none"
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="rounded-md border border-[#EAEAEC] bg-white px-3 py-2 text-sm"
                >
                  <option value="all">All categories</option>
                  {subcategories.map((s) => (
                    <option key={s.subcategory} value={s.subcategory}>
                      {s.subcategory}
                    </option>
                  ))}
                </select>
                <select
                  value={occasionFilter}
                  onChange={(e) => setOccasionFilter(e.target.value)}
                  className="rounded-md border border-[#EAEAEC] bg-white px-3 py-2 text-sm"
                >
                  <option value="all">All occasions</option>
                  {OCCASIONS.map((o) => (
                    <option key={o} value={o}>
                      {titleCase(o)}
                    </option>
                  ))}
                </select>
                <select
                  value={sizeFilter}
                  onChange={(e) => setSizeFilter(e.target.value)}
                  className="rounded-md border border-[#EAEAEC] bg-white px-3 py-2 text-sm"
                >
                  <option value="all">All sizes</option>
                  {SIZES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <select
                  value={brandFilter}
                  onChange={(e) => setBrandFilter(e.target.value)}
                  className="rounded-md border border-[#EAEAEC] bg-white px-3 py-2 text-sm"
                >
                  <option value="all">All brands</option>
                  {brands.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={0}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Max price ₹"
                  className="rounded-md border border-[#EAEAEC] px-3 py-2 text-sm focus:border-[#FF3F6C] focus:outline-none"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex gap-2">
                  {["all", "men", "women"].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGenderFilter(g)}
                      className={`rounded-full px-3 py-1 font-bold uppercase ${
                        genderFilter === g ? "bg-[#FF3F6C] text-white" : "bg-[#F5F5F6] text-[#696E79]"
                      }`}
                    >
                      {g === "all" ? "All Genders" : g}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => openCatalogWith({})}
                  className="inline-flex items-center gap-1 font-semibold text-[#FF3F6C] hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset filters
                </button>
              </div>
            </section>

            <section className="grid gap-4 lg:grid-cols-2">
              {renderSizeAdvisor(true)}
              <div className="rounded-xl border border-[#EAEAEC] bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-extrabold">Your outfit</h2>
                  <button
                    type="button"
                    onClick={() => setView("lookbook")}
                    className="text-xs font-bold text-[#FF3F6C] hover:underline"
                  >
                    Open Outfit Builder →
                  </button>
                </div>
                <dl className="mt-3 space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-[#696E79]">Top:</dt>
                    <dd className="font-semibold">{(outfit.top && outfit.top.name) || "not chosen"}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#696E79]">Bottom:</dt>
                    <dd className="font-semibold">{(outfit.bottom && outfit.bottom.name) || "not chosen"}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#696E79]">Footwear:</dt>
                    <dd className="font-semibold">{(outfit.footwear && outfit.footwear.name) || "not chosen"}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#696E79]">Accessory:</dt>
                    <dd className="font-semibold">{(outfit.accessory && outfit.accessory.name) || "not chosen"}</dd>
                  </div>
                </dl>
                <p className="mt-3 text-base font-extrabold">Total {formatINR(outfitTotal)}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={!selectedOutfitItems.length}
                    onClick={() => saveCurrentOutfit()}
                    className="inline-flex items-center gap-1 rounded-md bg-[#FF3F6C] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-50"
                  >
                    <Heart className="h-3.5 w-3.5" /> Save
                  </button>
                  <button
                    type="button"
                    disabled={!selectedOutfitItems.length}
                    onClick={copyShareLink}
                    className="inline-flex items-center gap-1 rounded-md bg-[#FF3F6C] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-50"
                  >
                    <Copy className="h-3.5 w-3.5" /> Copy link
                  </button>
                  <button
                    type="button"
                    disabled={!selectedOutfitItems.length}
                    onClick={() => addMultipleToCart(selectedOutfitItems)}
                    className="inline-flex items-center gap-1 rounded-md bg-[#FF3F6C] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-50"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" /> Add to bag
                  </button>
                  <button
                    type="button"
                    onClick={() => setOutfit({ top: null, bottom: null, footwear: null, accessory: null })}
                    className="rounded-md border border-[#EAEAEC] px-3 py-1.5 text-xs font-bold"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-[#EAEAEC] bg-[#F5F5F6]/70 p-4 text-xs text-[#696E79]">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-[#282C3F]">Store insights</h2>
                <button
                  type="button"
                  onClick={() => setView("insights")}
                  className="font-bold text-[#FF3F6C] hover:underline"
                >
                  Full dashboard →
                </button>
              </div>
              <p className="mt-2 truncate">
                <strong className="text-[#282C3F]">Most saved outfits:</strong>{" "}
                {savedOutfits.slice(0, 3).map((o) => `${o.name} (1)`).join(", ")}
              </p>
              <p className="mt-1 truncate">
                <strong className="text-[#282C3F]">Top sizing issues:</strong>{" "}
                {sizingIssues
                  .slice(0, 3)
                  .map((s) => `${s.productName}: ${s.issue} (${s.count})`)
                  .join(", ")}
              </p>
            </section>

            <section>
              <p className="text-sm font-bold text-[#696E79]">{filteredProducts.length} products</p>
              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-4">
                {filteredProducts.map(renderProductCard)}
              </div>
            </section>
          </div>
        )}

        {view === "lookbook" && (
          <div className="mx-auto max-w-5xl space-y-8 px-4 py-8">
            <section className="rounded-2xl border border-[#EAEAEC] bg-white p-6 shadow-sm">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  {
                    key: "top",
                    label: "Top",
                    product: outfit.top,
                    target: "top",
                    clear: () => setOutfit((p) => ({ ...p, top: null })),
                  },
                  {
                    key: "bottom",
                    label: "Bottom",
                    product: outfit.bottom,
                    target: "bottom",
                    clear: () => setOutfit((p) => ({ ...p, bottom: null })),
                  },
                  {
                    key: "footwear",
                    label: "Footwear",
                    product: outfit.footwear,
                    target: "footwear",
                    clear: () => setOutfit((p) => ({ ...p, footwear: null })),
                  },
                  {
                    key: "accessory",
                    label: "Accessory",
                    product: outfit.accessory,
                    target: "accessory",
                    clear: () => setOutfit((p) => ({ ...p, accessory: null })),
                  },
                ].map(({ key, label, product, target, clear }) => (
                  <div
                    key={key}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveSlot(target)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveSlot(target);
                      }
                    }}
                    className={`relative flex min-h-[250px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-4 text-center transition-colors ${
                      activeSlot === target
                        ? "border-[#FF3F6C] bg-white ring-2 ring-[#FF3F6C]/20"
                        : product
                          ? "border-[#FF3F6C]/40 bg-white"
                          : "border-[#EAEAEC] bg-[#F5F5F6]/50 hover:border-[#FF3F6C]"
                    }`}
                  >
                    {product ? (
                      <>
                        <button
                          type="button"
                          aria-label={`Remove ${label}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            clear();
                          }}
                          className="absolute right-2.5 top-2.5 rounded-full bg-white p-1 text-[#696E79] shadow hover:text-[#FF3F6C]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="h-40 w-full rounded-lg object-cover"
                        />
                        <p className="mt-2 text-xs font-extrabold uppercase">{product.brand}</p>
                        <p className="line-clamp-1 text-xs text-[#696E79]">{product.name}</p>
                        <p className="mt-1 text-sm font-extrabold text-[#FF3F6C]">{formatINR(product.price)}</p>
                      </>
                    ) : (
                      <div className="flex flex-col items-center text-[#696E79]">
                        <Plus className="h-6 w-6" />
                        <span className="mt-2 text-sm font-semibold">{label}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#EAEAEC] pt-4">
                <span className="text-base font-extrabold">Combined price</span>
                <span className="text-2xl font-extrabold">{formatINR(outfitTotal)}</span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={surpriseOutfit}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#EAEAEC] text-sm font-semibold hover:bg-[#F5F5F6]"
                >
                  <Shuffle className="h-4 w-4" /> Surprise me
                </button>
                <button
                  type="button"
                  onClick={aiCompleteOutfit}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#EAEAEC] text-sm font-semibold hover:bg-[#F5F5F6]"
                >
                  <Sparkles className="h-4 w-4 text-[#FF3F6C]" /> AI complete
                </button>
              </div>

              <button
                type="button"
                disabled={!selectedOutfitItems.length}
                onClick={() => addMultipleToCart(selectedOutfitItems)}
                className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#FF3F6C] text-sm font-bold uppercase tracking-wider text-white hover:bg-[#E6335D] disabled:opacity-50"
              >
                <ShoppingBag className="h-4 w-4" /> ADD OUTFIT TO BAG
              </button>

              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  disabled={!selectedOutfitItems.length}
                  onClick={copyShareLink}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-md border border-[#EAEAEC] text-sm font-semibold hover:bg-[#F5F5F6] disabled:opacity-50"
                >
                  <Link2 className="h-4 w-4" /> Copy shareable link
                </button>
                {selectedOutfitItems.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setOutfit({ top: null, bottom: null, footwear: null, accessory: null })}
                    className="inline-flex h-10 items-center gap-1 rounded-md px-3 text-sm font-semibold text-[#696E79] hover:text-[#FF3F6C]"
                  >
                    <Trash2 className="h-4 w-4" /> Clear
                  </button>
                )}
              </div>

              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={lookName}
                  onChange={(e) => setLookName(e.target.value)}
                  placeholder="Name this look"
                  className="flex-1 rounded-md border border-[#EAEAEC] px-3 py-2 text-sm focus:border-[#FF3F6C] focus:outline-none"
                />
                <button
                  type="button"
                  disabled={!selectedOutfitItems.length}
                  onClick={() => saveCurrentOutfit(lookName)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#EAEAEC] px-4 py-2 text-sm font-semibold hover:bg-[#F5F5F6] disabled:opacity-50"
                >
                  <Heart className="h-4 w-4 text-[#FF3F6C]" /> Save
                </button>
              </div>
              <p className="mt-2.5 text-xs text-[#696E79]">
                Pick a top, a bottom and footwear or an accessory to save, share or buy the look.
              </p>
            </section>

            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {["top", "bottom", "footwear", "accessory"].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setActiveSlot(slot)}
                      className={`rounded-full px-4 py-1.5 text-xs font-extrabold uppercase ${
                        activeSlot === slot ? "bg-[#FF3F6C] text-white" : "border border-[#EAEAEC] bg-white"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
                <div className="flex gap-1.5">
                  {["all", "men", "women"].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setBuilderGender(g)}
                      className={`rounded-md px-2.5 py-1 text-xs font-bold uppercase ${
                        builderGender === g ? "bg-[#282C3F] text-white" : "bg-[#F5F5F6] text-[#696E79]"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                {CATALOG.filter(
                  (p) =>
                    p.slot === activeSlot &&
                    (builderGender === "all" || p.gender === builderGender || p.gender === "unisex")
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setOutfit((prev) => ({ ...prev, [p.slot]: p }))}
                    className={`overflow-hidden rounded-lg border text-left ${
                      outfit[p.slot] && outfit[p.slot].id === p.id
                        ? "border-[#FF3F6C] ring-2 ring-[#FF3F6C]/30"
                        : "border-[#EAEAEC] hover:shadow-md"
                    }`}
                  >
                    <img src={p.image_url} alt={p.name} className="aspect-[3/4] w-full object-cover" />
                    <div className="p-2.5">
                      <p className="text-xs font-extrabold uppercase">{p.brand}</p>
                      <p className="line-clamp-1 text-xs text-[#696E79]">{p.name}</p>
                      <p className="mt-1 text-sm font-extrabold">{formatINR(p.price)}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {view === "stylist" && (
          <div className="mx-auto max-w-4xl space-y-8 px-4 py-10">
            <section>
              <h1 className="flex items-center gap-2.5 text-3xl font-extrabold">
                <Sparkles className="h-7 w-7 text-[#FF3F6C]" /> AI Stylist
              </h1>
              <p className="mt-2 text-base text-[#696E79]">
                Tell me who it is for, the occasion and your budget. I will pick complete looks from the store.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {QUICK_PROMPTS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => {
                      setStylistInput(chip);
                      setStylistResult(runStylistEngine(chip));
                    }}
                    className="rounded-full border border-[#EAEAEC] bg-white px-4 py-2.5 text-sm font-medium hover:border-[#FF3F6C] hover:bg-[#FFF0F5]"
                  >
                    {chip}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (stylistInput.trim()) setStylistResult(runStylistEngine(stylistInput));
                }}
                className="mt-8 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={stylistInput}
                  onChange={(e) => setStylistInput(e.target.value)}
                  placeholder="e.g. Ethnic outfit for a wedding under ₹5,000"
                  className="flex-1 rounded-full border border-[#EAEAEC] bg-[#F5F5F6]/70 px-5 py-3.5 text-sm focus:border-[#FF3F6C] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Ask AI Stylist"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FF3F6C] text-white hover:bg-[#E6335D]"
                >
                  <Send className="h-5 w-5" />
                </button>
              </form>
            </section>

            {stylistResult && (
              <section className="space-y-5">
                <div className="rounded-xl bg-[#FFF0F5] p-4">
                  <p className="text-sm font-bold">{stylistResult.summary}</p>
                  <p className="mt-1 text-xs text-[#696E79]">
                    Recommended Size: <strong>{sizeRec.recommendedSize}</strong> ({sizeRec.confidence}% fit confidence)
                  </p>
                </div>
                {stylistResult.looks.map((look) => (
                  <article key={look.id} className="rounded-2xl border border-[#EAEAEC] bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h2 className="text-lg font-extrabold">{look.title}</h2>
                        <p className="text-sm text-[#696E79]">{look.reason}</p>
                      </div>
                      <p className="text-xl font-extrabold text-[#FF3F6C]">{formatINR(look.totalPrice)}</p>
                    </div>
                    <div className="mt-4 grid gap-4 sm:grid-cols-3">
                      {look.items.map((item) => (
                        <div key={item.id} className="rounded-lg border border-[#EAEAEC] p-2.5">
                          <img src={item.image_url} alt={item.name} className="h-44 w-full rounded object-cover" />
                          <p className="mt-2 text-xs font-extrabold uppercase">{item.brand}</p>
                          <p className="line-clamp-1 text-xs text-[#696E79]">{item.name}</p>
                          <p className="mt-1 text-sm font-extrabold">{formatINR(item.price)}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => addMultipleToCart(look.items)}
                        className="inline-flex items-center gap-2 rounded-md bg-[#FF3F6C] px-4 py-2 text-sm font-bold text-white hover:bg-[#E6335D]"
                      >
                        <ShoppingBag className="h-4 w-4" /> Add Look to Bag
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOutfit({
                            top: look.items.find((i) => i.slot === "top") || null,
                            bottom: look.items.find((i) => i.slot === "bottom") || null,
                            footwear: look.items.find((i) => i.slot === "footwear") || null,
                            accessory: look.items.find((i) => i.slot === "accessory") || null,
                          });
                          setView("lookbook");
                        }}
                        className="inline-flex items-center gap-2 rounded-md border border-[#EAEAEC] px-4 py-2 text-sm font-bold hover:bg-[#F5F5F6]"
                      >
                        <Shirt className="h-4 w-4" /> Customize in Builder
                      </button>
                    </div>
                  </article>
                ))}
              </section>
            )}
          </div>
        )}

        {view === "cart" && (
          <div className="mx-auto max-w-6xl px-4 py-8">
            {recentOrder ? (
              <div className="mx-auto max-w-3xl space-y-6 py-4">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                  <h1 className="mt-3 text-2xl font-extrabold">Order {recentOrder.id} Confirmed!</h1>
                  <p className="mt-1 text-sm text-[#696E79]">
                    Total paid: <strong>{formatINR(recentOrder.totalPrice)}</strong>. Share fit feedback to update Store
                    Insights live.
                  </p>
                </div>
                <div className="space-y-4 rounded-xl border border-[#EAEAEC] bg-white p-5">
                  <h2 className="text-base font-extrabold">Post-Order Fit Feedback</h2>
                  {recentOrder.items.map((item) => (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAEAEC] pb-3 last:border-b-0"
                    >
                      <div>
                        <p className="text-sm font-bold">{item.product.name}</p>
                        <p className="text-xs text-[#696E79]">
                          Size {item.size} · Qty {item.quantity}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {FEEDBACK_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => submitFeedback(recentOrder.id, item.product.id, opt)}
                            className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                              item.feedback === opt ? "bg-[#FF3F6C] text-white" : "border border-[#EAEAEC]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setView("insights")}
                    className="rounded-md bg-[#FF3F6C] px-5 py-2.5 text-sm font-bold text-white"
                  >
                    View Store Insights
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRecentOrder(null);
                      setView("products");
                    }}
                    className="rounded-md border border-[#EAEAEC] px-5 py-2.5 text-sm font-bold"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            ) : cart.length === 0 ? (
              <div className="mx-auto flex max-w-md flex-col items-center justify-center py-20 text-center">
                <ShoppingBag className="h-14 w-14 text-[#696E79]" strokeWidth={1.6} />
                <h1 className="mt-5 text-2xl font-extrabold">Your bag is empty</h1>
                <p className="mt-2 text-sm text-[#696E79]">Add something you love, or build a full outfit in one go.</p>
                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={() => openCatalogWith({})}
                    className="rounded-md bg-[#FF3F6C] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#E6335D]"
                  >
                    Shop now
                  </button>
                  <button
                    type="button"
                    onClick={() => setView("lookbook")}
                    className="rounded-md border border-[#EAEAEC] px-5 py-2.5 text-sm font-bold hover:bg-[#F5F5F6]"
                  >
                    Build an outfit
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <h1 className="text-2xl font-extrabold">Shopping Bag ({cartCount} items)</h1>
                <div className="mt-6 grid gap-8 lg:grid-cols-3">
                  <div className="space-y-4 lg:col-span-2">
                    {cart.map((item) => (
                      <div
                        key={`${item.product.id}-${item.size}`}
                        className="flex gap-4 rounded-xl border border-[#EAEAEC] bg-white p-4"
                      >
                        <img
                          src={item.product.image_url}
                          alt={item.product.name}
                          className="h-32 w-24 rounded object-cover"
                        />
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex justify-between">
                            <div>
                              <p className="text-xs font-extrabold uppercase">{item.product.brand}</p>
                              <h2 className="text-sm font-semibold">{item.product.name}</h2>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setCart((p) =>
                                  p.filter((x) => !(x.product.id === item.product.id && x.size === item.size))
                                )
                              }
                              className="text-[#696E79] hover:text-[#FF3F6C]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="flex items-center gap-4">
                            <select
                              value={item.size}
                              onChange={(e) => {
                                const newSize = e.target.value;
                                if (newSize === item.size) return;
                                setCart((prev) => {
                                  const existingTarget = prev.find(
                                    (x) => x.product.id === item.product.id && x.size === newSize
                                  );
                                  if (existingTarget) {
                                    return prev
                                      .filter((x) => !(x.product.id === item.product.id && x.size === item.size))
                                      .map((x) =>
                                        x.product.id === item.product.id && x.size === newSize
                                          ? { ...x, quantity: x.quantity + item.quantity }
                                          : x
                                      );
                                  }
                                  return prev.map((x) =>
                                    x.product.id === item.product.id && x.size === item.size
                                      ? { ...x, size: newSize }
                                      : x
                                  );
                                });
                              }}
                              className="rounded border border-[#EAEAEC] bg-[#F5F5F6] px-2 py-1 text-xs font-bold"
                            >
                              {item.product.sizes.map((s) => (
                                <option key={s} value={s}>
                                  Size: {s}
                                </option>
                              ))}
                            </select>
                            <div className="inline-flex items-center rounded border border-[#EAEAEC]">
                              <button
                                type="button"
                                onClick={() =>
                                  setCart((p) =>
                                    p
                                      .map((x) =>
                                        x.product.id === item.product.id && x.size === item.size
                                          ? { ...x, quantity: x.quantity - 1 }
                                          : x
                                      )
                                      .filter((x) => x.quantity > 0)
                                  )
                                }
                                className="px-2 py-1"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="px-3 text-xs font-bold">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() =>
                                  setCart((p) =>
                                    p.map((x) =>
                                      x.product.id === item.product.id && x.size === item.size
                                        ? { ...x, quantity: x.quantity + 1 }
                                        : x
                                    )
                                  )
                                }
                                className="px-2 py-1"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                          <p className="text-sm font-extrabold">{formatINR(item.product.price * item.quantity)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <aside className="h-fit rounded-xl border border-[#EAEAEC] bg-white p-5 shadow-sm">
                    <h2 className="text-xs font-extrabold uppercase text-[#696E79]">Price Details</h2>
                    <dl className="mt-4 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <dt className="text-[#696E79]">Total MRP</dt>
                        <dd>{formatINR(cart.reduce((s, i) => s + i.product.mrp * i.quantity, 0))}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-[#696E79]">Discount</dt>
                        <dd className="text-emerald-600">
                          -{formatINR(cart.reduce((s, i) => s + (i.product.mrp - i.product.price) * i.quantity, 0))}
                        </dd>
                      </div>
                      <div className="flex justify-between border-t border-[#EAEAEC] pt-3 text-base font-extrabold">
                        <dt>Total Amount</dt>
                        <dd>{formatINR(cart.reduce((s, i) => s + i.product.price * i.quantity, 0))}</dd>
                      </div>
                    </dl>
                    <button
                      type="button"
                      onClick={placeOrder}
                      className="mt-6 h-12 w-full rounded-md bg-[#FF3F6C] text-sm font-bold uppercase tracking-wider text-white hover:bg-[#E6335D]"
                    >
                      Place Order
                    </button>
                  </aside>
                </div>
              </div>
            )}
          </div>
        )}

        {view === "profile" && (
          <div className="mx-auto max-w-6xl space-y-10 px-4 py-8">
            <section className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-[#EAEAEC] bg-white p-5 shadow-sm">
                <h1 className="text-xl font-extrabold">Account & Fit Profile</h1>
                <p className="mt-1 text-sm text-[#696E79]">
                  Height, weight & fit preference power live size confidence scores across all products.
                </p>
                <div className="mt-5">
                  <label className="block text-xs font-bold uppercase text-[#696E79]">Display Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#EAEAEC] px-3 py-2 text-sm font-semibold focus:border-[#FF3F6C] focus:outline-none"
                  />
                </div>
              </div>
              {renderSizeAdvisor(false)}
            </section>

            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl font-extrabold">
                <Heart className="h-5 w-5 text-[#FF3F6C]" /> Saved Outfits ({savedOutfits.length})
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                {savedOutfits.map((saved) => (
                  <article key={saved.id} className="rounded-xl border border-[#EAEAEC] bg-white p-4 shadow-sm">
                    <div className="flex justify-between gap-2">
                      <h3 className="text-sm font-extrabold">{saved.name}</h3>
                      <button
                        type="button"
                        onClick={() => setSavedOutfits((p) => p.filter((o) => o.id !== saved.id))}
                        className="text-[#696E79] hover:text-[#FF3F6C]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-1 text-sm font-bold text-[#FF3F6C]">{formatINR(saved.totalPrice)}</p>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => addMultipleToCart(saved.items)}
                        className="inline-flex items-center gap-1 rounded-md bg-[#FF3F6C] px-3 py-1.5 text-xs font-bold text-white"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" /> Add All
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOutfit({
                            top: saved.items.find((i) => i.slot === "top") || null,
                            bottom: saved.items.find((i) => i.slot === "bottom") || null,
                            footwear: saved.items.find((i) => i.slot === "footwear") || null,
                            accessory: saved.items.find((i) => i.slot === "accessory") || null,
                          });
                          setView("lookbook");
                        }}
                        className="inline-flex items-center gap-1 rounded-md border border-[#EAEAEC] px-3 py-1.5 text-xs font-bold"
                      >
                        <Shirt className="h-3.5 w-3.5" /> Open in Builder
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-xl font-extrabold">
                <Package className="h-5 w-5 text-[#FF3F6C]" /> My Orders ({orders.length})
              </h2>
              {orders.length === 0 ? (
                <p className="rounded-xl border border-dashed border-[#EAEAEC] p-8 text-center text-sm text-[#696E79]">
                  No orders placed yet.
                </p>
              ) : (
                orders.map((order) => (
                  <div key={order.id} className="rounded-xl border border-[#EAEAEC] bg-white p-5">
                    <div className="flex justify-between border-b border-[#EAEAEC] pb-2 font-extrabold">
                      <span>Order {order.id}</span>
                      <span className="text-[#FF3F6C]">{formatINR(order.totalPrice)}</span>
                    </div>
                    <div className="mt-3 space-y-2">
                      {order.items.map((item) => (
                        <div
                          key={`${item.product.id}-${item.size}`}
                          className="flex flex-wrap items-center justify-between gap-2 text-sm"
                        >
                          <span>
                            {item.product.name} (Size {item.size})
                          </span>
                          <div className="flex gap-1.5">
                            {FEEDBACK_OPTIONS.map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => submitFeedback(order.id, item.product.id, opt)}
                                className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                                  item.feedback === opt ? "bg-[#FF3F6C] text-white" : "border border-[#EAEAEC]"
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </section>
          </div>
        )}

        {view === "insights" && (
          <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
            <div>
              <h1 className="flex items-center gap-2.5 text-3xl font-extrabold">
                <BarChart3 className="h-7 w-7 text-[#FF3F6C]" /> Store Insights
              </h1>
              <p className="mt-1 text-sm text-[#696E79]">Live analytics from saved outfits and post-order fit feedback.</p>
            </div>
            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-[#EAEAEC] bg-white p-5">
                <p className="text-xs font-bold uppercase text-[#696E79]">Catalog Styles</p>
                <p className="mt-2 text-3xl font-extrabold">{CATALOG.length}</p>
              </div>
              <div className="rounded-xl border border-[#EAEAEC] bg-white p-5">
                <p className="text-xs font-bold uppercase text-[#696E79]">Saved Outfits</p>
                <p className="mt-2 text-3xl font-extrabold">{savedOutfits.length}</p>
              </div>
              <div className="rounded-xl border border-[#EAEAEC] bg-white p-5">
                <p className="text-xs font-bold uppercase text-[#696E79]">Fit Feedback Logs</p>
                <p className="mt-2 text-3xl font-extrabold">
                  {sizingIssues.reduce((s, i) => s + i.count, 0)}
                </p>
              </div>
              <div className="rounded-xl border border-[#EAEAEC] bg-white p-5">
                <p className="text-xs font-bold uppercase text-[#696E79]">Your Fit Confidence</p>
                <p className="mt-2 text-3xl font-extrabold text-emerald-600">{sizeRec.confidence}%</p>
              </div>
            </section>
            <section className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-[#EAEAEC] bg-white p-6">
                <h2 className="text-lg font-extrabold">Most saved outfits</h2>
                <ul className="mt-4 space-y-3">
                  {savedOutfits.map((o) => (
                    <li
                      key={o.id}
                      className="flex items-center justify-between gap-3 rounded-lg bg-[#F5F5F6] px-3.5 py-3 text-sm"
                    >
                      <span className="font-semibold">{o.name}</span>
                      <span className="shrink-0 rounded-full bg-[#FFF0F5] px-2.5 py-0.5 text-xs font-extrabold text-[#FF3F6C]">
                        {formatINR(o.totalPrice)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-[#EAEAEC] bg-white p-6">
                <h2 className="text-lg font-extrabold">Top sizing issues</h2>
                <ul className="mt-4 space-y-3">
                  {sizingIssues.map((s) => (
                    <li
                      key={`${s.productId}-${s.issue}`}
                      className="flex items-center justify-between gap-3 rounded-lg bg-[#F5F5F6] px-3.5 py-3 text-sm"
                    >
                      <span className="font-semibold">{s.productName}</span>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-extrabold ${
                          s.issue === "True to Size" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {s.issue} ({s.count})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        )}
      </main>

      <footer className="mt-16 border-t border-[#EAEAEC] bg-[#F5F5F6]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <p className="text-xl font-extrabold text-[#FF3F6C]">FitLoop</p>
            <p className="mt-2 max-w-md text-sm text-[#696E79]">
              Fashion you can pair with confidence and order in the right size, first time.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider">SHOP</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#696E79]">
              <li>
                <button type="button" onClick={() => openCatalogWith({ gender: "men" })} className="hover:text-[#FF3F6C]">
                  Men
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openCatalogWith({ gender: "women" })}
                  className="hover:text-[#FF3F6C]"
                >
                  Women
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openCatalogWith({})} className="hover:text-[#FF3F6C]">
                  All Products
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider">TOOLS</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#696E79]">
              <li>
                <button type="button" onClick={() => setView("lookbook")} className="hover:text-[#FF3F6C]">
                  Outfit Builder
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setView("profile")} className="hover:text-[#FF3F6C]">
                  Size & Fit Advisor
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setView("stylist")} className="hover:text-[#FF3F6C]">
                  AI Stylist
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setView("insights")} className="hover:text-[#FF3F6C]">
                  Store Insights
                </button>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-lg bg-[#282C3F] px-4 py-3 text-sm font-semibold text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
