import { useEffect, useMemo, useState } from "react";
import {
  Coffee,
  UtensilsCrossed,
  ShoppingBag,
  Sparkles,
  LogOut,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Send,
  X,
  Receipt,
  ArrowLeft,
  MessageSquare,
  ShieldCheck,
  RefreshCw
} from "lucide-react";
import Loginpage from "./Loginpage";
import Carousel from "./Carouselfile";
import "./App.css";

const assetModules = import.meta.glob("./assets/*", {
  eager: true,
  import: "default"
});

const pickAsset = (prefixes, fallbackUrl = "") => {
  const entries = Object.entries(assetModules);
  for (const prefix of prefixes) {
    const lower = prefix.toLowerCase();
    const hit = entries.find(([key]) => key.toLowerCase().includes(lower));
    if (hit) return hit[1];
  }
  return fallbackUrl;
};

const rollsImg = pickAsset(["chicken fry roll"]);
const eggPuffsImg = pickAsset(["home made egg puffs", "egg puffs"]);
const samosaImg = pickAsset(["samosa"]);
const biryaniImg = pickAsset(["easy chicken biryani", "biryani"], rollsImg);
const mealsImg = pickAsset(["noodles"], biryaniImg);
const parottaImg = pickAsset(["parotta (3 pieces)", "parotta"], mealsImg);

const chocoAssortImg = pickAsset(["chocolates", "chocolat"]);
const dairyMilkImg = pickAsset(["dairymilk"], chocoAssortImg);
const kitkatImg = pickAsset(["kitkat"], chocoAssortImg);
const fiveStarImg = pickAsset(["sweets"], chocoAssortImg);
const oneRupeeChocoImg = pickAsset(["1rupeechocolate"], chocoAssortImg);

const laysImg = pickAsset(["chips"]);

const bottleMilkshakeImg = pickAsset(["bottle milkshake", "milkshake"]);
const packetMilkshakeImg = pickAsset(["packet milkshake", "milkshake"], bottleMilkshakeImg);

const iceCreamCommonImg = pickAsset(["ice-cream for lifeeee", "cone ice"], bottleMilkshakeImg);
const iceCreamConeImg = pickAsset(["cone ice"], iceCreamCommonImg);
const iceCreamPopImg = pickAsset(["ice bar"], iceCreamCommonImg);
const tubeIceImg = pickAsset(["tube ice cream"], iceCreamCommonImg);

const cookiesImg = pickAsset(["cookies"], chocoAssortImg);
const creamBiscuitImg = pickAsset(["cream biscuits"], cookiesImg);
const normalBiscuitImg = pickAsset(["biscuits"], cookiesImg);
const cakePackImg = pickAsset(["biscuits&cake"], cookiesImg);

const chaiGlassImg = pickAsset(["tea"]);
const coffeeImg = pickAsset(["coffee"], chaiGlassImg);
const bottleJuiceImg = pickAsset(["bottle juice", "juices"]);
const canJuiceImg = pickAsset(["cane juice", "juices"], bottleJuiceImg);
const packetJuiceImg = pickAsset(["packet juice", "juices"], bottleJuiceImg);
const juicesHubImg = pickAsset(["juices", "bottle juice"]);
const waterImg = pickAsset(["bottle water"], juicesHubImg);

// Cafe specific assets from src/assets
const cafeFreshJuiceImg = pickAsset(["fresh juice"], juicesHubImg);
const cafeFriesImg = pickAsset(["fries.jpg", "fries"], eggPuffsImg);
const cafeLoadedFriesImg = pickAsset(["loadedfries"], cafeFriesImg);
const cafeChickenLaysImg = pickAsset(["layschicken"], laysImg);
const cafeFriedRiceImg = pickAsset(["egg fried rice"], biryaniImg);
const cafeScoopImg = pickAsset(["scope icecream"], iceCreamCommonImg);
const cafeShakeImg = pickAsset(["milkshakee", "milkshake"], bottleMilkshakeImg);
const cafeWrapImg = pickAsset(["wrap"], rollsImg);

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const MENU_CONFIG = {
  Canteen: {
    aiName: "Canteen AI",
    tokenCategories: new Set(["Snacks", "Meals"]),
    stockOnlyCategories: new Set(["Milkshakes", "Ice Creams"]),
    hubs: [
      { id: "hub-snacks", key: "Snacks", title: "Rolls & Puffs", subtitle: "Rolls, Puffs & Samosa", image: rollsImg },
      { id: "hub-meals", key: "Meals", title: "Lunch Order Meals", subtitle: "Noodles, Parotta & Biryani", image: biryaniImg },
      { id: "hub-chocolates", key: "Chocolates", title: "Chocolates", subtitle: "Dairy Milk, KitKat, 5 Star & ₹1 Chocolate", image: chocoAssortImg },
      { id: "hub-lays", key: "Lays", title: "Lay's", subtitle: "Salt, Masala & Flavors", image: laysImg },
      { id: "hub-milkshakes", key: "Milkshakes", title: "Milkshakes", subtitle: "Bottle & Packet Milkshakes", image: bottleMilkshakeImg },
      { id: "hub-icecream", key: "Ice Creams", title: "Ice Creams", subtitle: "Cone, Tub Ice, Bar & Tube Ice", image: iceCreamCommonImg },
      { id: "hub-cakes-biscuits", key: "Cake & Biscuits", title: "Cake & Biscuits", subtitle: "Cookies, Cream Biscuit & Normal Biscuit", image: cakePackImg },
      { id: "hub-drinks", key: "Drinks", title: "Drinks", subtitle: "Tea, Coffee, Juices & Bottle Water", image: juicesHubImg }
    ],
    items: {
      Snacks: [
        {
          id: "grp-rolls",
          name: "Rolls",
          diet: "Non-Veg",
          price: 65,
          image: rollsImg,
          description: "Veg, Egg & Chicken rolls.",
          variants: [
            { label: "Veg Roll", price: 55, diet: "Veg", stock: "Available", qty: 15 },
            { label: "Egg Roll", price: 60, diet: "Non-Veg", stock: "Available", qty: 12 },
            { label: "Chicken Roll", price: 65, diet: "Non-Veg", stock: "Available", qty: 10 }
          ]
        },
        {
          id: "grp-puffs",
          name: "Puffs",
          diet: "Non-Veg",
          price: 30,
          image: eggPuffsImg,
          description: "Veg, Egg & Chicken puffs.",
          variants: [
            { label: "Veg Puffs", price: 25, diet: "Veg", stock: "Available", qty: 20 },
            { label: "Egg Puffs", price: 30, diet: "Non-Veg", stock: "Available", qty: 18 },
            { label: "Chicken Puffs", price: 38, diet: "Non-Veg", stock: "Available", qty: 14 }
          ]
        },
        {
          id: "item-samosa",
          name: "Samosa",
          diet: "Veg",
          price: 20,
          stock: "Available",
          qty: 25,
          image: samosaImg,
          description: "Crispy veg samosa."
        }
      ],
      Meals: [
        {
          id: "grp-noodles",
          name: "Noodles",
          diet: "Veg",
          price: 85,
          image: mealsImg,
          description: "External order meal.",
          variants: [
            { label: "Veg Noodles", price: 85, diet: "Veg", stock: "Order", qty: 15 },
            { label: "Egg Noodles", price: 95, diet: "Non-Veg", stock: "Order", qty: 12 },
            { label: "Chicken Noodles", price: 115, diet: "Non-Veg", stock: "Order", qty: 10 }
          ]
        },
        {
          id: "grp-parotta",
          name: "Parotta",
          diet: "Veg",
          price: 75,
          image: parottaImg,
          description: "External order meal.",
          variants: [
            { label: "Veg Parotta", price: 75, diet: "Veg", stock: "Order", qty: 16 },
            { label: "Egg Kothu Parotta", price: 95, diet: "Non-Veg", stock: "Order", qty: 10 },
            { label: "Chicken Kothu Parotta", price: 120, diet: "Non-Veg", stock: "Order", qty: 8 }
          ]
        },
        {
          id: "grp-biryani",
          name: "Biryani",
          diet: "Non-Veg",
          price: 130,
          image: biryaniImg,
          description: "External order meal.",
          variants: [
            { label: "Veg Biryani", price: 105, diet: "Veg", stock: "Order", qty: 12 },
            { label: "Egg Biryani", price: 120, diet: "Non-Veg", stock: "Order", qty: 10 },
            { label: "Chicken Biryani", price: 145, diet: "Non-Veg", stock: "Order", qty: 10 }
          ]
        }
      ],
      Chocolates: [
        {
          id: "ch-dairymilk",
          name: "Dairy Milk",
          diet: "Veg",
          price: 40,
          stock: "In Stock",
          image: dairyMilkImg,
          description: "Dairy Milk varieties.",
          variants: [
            { label: "Dairy Milk Regular", price: 20, diet: "Veg", stock: "In Stock", qty: 14 },
            { label: "Dairy Milk Silk", price: 85, diet: "Veg", stock: "Low Stock · 2 left", qty: 2 },
            { label: "Dairy Milk Fruit & Nut", price: 50, diet: "Veg", stock: "Out of Stock", qty: 0 }
          ]
        },
        {
          id: "ch-kitkat",
          name: "KitKat",
          diet: "Veg",
          price: 30,
          stock: "In Stock",
          image: kitkatImg,
          description: "KitKat varieties.",
          variants: [
            { label: "KitKat 2-Finger", price: 15, diet: "Veg", stock: "In Stock", qty: 16 },
            { label: "KitKat 4-Finger", price: 35, diet: "Veg", stock: "Low Stock · 3 left", qty: 3 }
          ]
        },
        {
          id: "ch-5star",
          name: "5 Star",
          diet: "Veg",
          price: 25,
          stock: "In Stock",
          image: fiveStarImg,
          description: "5 Star varieties.",
          variants: [
            { label: "5 Star Classic", price: 10, diet: "Veg", stock: "In Stock", qty: 20 },
            { label: "5 Star 3D", price: 25, diet: "Veg", stock: "Out of Stock", qty: 0 }
          ]
        },
        {
          id: "ch-1rs",
          name: "₹1 Chocolate",
          diet: "Veg",
          price: 1,
          stock: "In Stock",
          image: oneRupeeChocoImg,
          description: "Mango & Gems types.",
          variants: [
            { label: "Mango Bite", price: 1, diet: "Veg", stock: "In Stock", qty: 40 },
            { label: "Gems Pack", price: 5, diet: "Veg", stock: "Low Stock · 8 left", qty: 8 }
          ]
        }
      ],
      Lays: [
        {
          id: "ly-all",
          name: "Lay's",
          diet: "Veg",
          price: 20,
          stock: "Check Options",
          image: laysImg,
          description: "Salt, Masala & more flavors.",
          variants: [
            { label: "Salt", price: 20, diet: "Veg", stock: "In Stock", qty: 12 },
            { label: "Masala", price: 20, diet: "Veg", stock: "Low Stock · 3 left", qty: 3 },
            { label: "Cream & Onion", price: 20, diet: "Veg", stock: "In Stock", qty: 9 },
            { label: "Chile Limon", price: 20, diet: "Veg", stock: "Out of Stock", qty: 0 }
          ]
        }
      ],
      Milkshakes: [
        {
          id: "ms-bottle",
          name: "Bottle Milkshake",
          diet: "Veg",
          price: 60,
          stock: "Check Flavors",
          image: bottleMilkshakeImg,
          description: "Chocolate & Strawberry flavors.",
          variants: [
            { label: "Chocolate", price: 60, diet: "Veg", stock: "In Stock", qty: 8 },
            { label: "Strawberry", price: 65, diet: "Veg", stock: "Low Stock · 2 left", qty: 2 }
          ]
        },
        {
          id: "ms-packet",
          name: "Packet Milkshake",
          diet: "Veg",
          price: 40,
          stock: "Check Flavors",
          image: packetMilkshakeImg,
          description: "Chocolate & Strawberry flavors.",
          variants: [
            { label: "Chocolate", price: 40, diet: "Veg", stock: "In Stock", qty: 10 },
            { label: "Strawberry", price: 45, diet: "Veg", stock: "Low Stock · 3 left", qty: 3 }
          ]
        }
      ],
      "Ice Creams": [
        {
          id: "ic-cone",
          name: "Cone",
          diet: "Veg",
          price: 45,
          stock: "Available Flavors",
          image: iceCreamConeImg,
          description: "Cone flavors.",
          variants: [
            { label: "Chocolate", price: 45, diet: "Veg", stock: "In Stock", qty: 9 },
            { label: "Butterscotch", price: 50, diet: "Veg", stock: "Low Stock · 2 left", qty: 2 },
            { label: "Vanilla", price: 40, diet: "Veg", stock: "Out of Stock", qty: 0 }
          ]
        },
        {
          id: "ic-tub",
          name: "Tub Ice",
          diet: "Veg",
          price: 90,
          stock: "Available Flavors",
          image: iceCreamCommonImg,
          description: "Tub ice flavors.",
          variants: [
            { label: "Chocolate", price: 90, diet: "Veg", stock: "In Stock", qty: 6 },
            { label: "Vanilla", price: 80, diet: "Veg", stock: "Low Stock · 2 left", qty: 2 },
            { label: "Mango", price: 95, diet: "Veg", stock: "Out of Stock", qty: 0 }
          ]
        },
        {
          id: "ic-bar",
          name: "Bar",
          diet: "Veg",
          price: 35,
          stock: "Available Flavors",
          image: iceCreamPopImg,
          description: "Bar flavors.",
          variants: [
            { label: "Choco", price: 40, diet: "Veg", stock: "In Stock", qty: 11 },
            { label: "Orange", price: 25, diet: "Veg", stock: "Low Stock · 4 left", qty: 4 }
          ]
        },
        {
          id: "ic-tube",
          name: "Tube Ice",
          diet: "Veg",
          price: 20,
          stock: "Low Stock · 5 left",
          qty: 5,
          image: tubeIceImg,
          description: "Frozen tube ice."
        }
      ],
      "Cake & Biscuits": [
        {
          id: "cb-cookies",
          name: "Cookies",
          diet: "Veg",
          price: 35,
          stock: "In Stock",
          image: cookiesImg,
          description: "Chocolate cookies.",
          variants: [
            { label: "Amul Chocolate", price: 35, diet: "Veg", stock: "In Stock", qty: 12 },
            { label: "Choco Chip", price: 40, diet: "Veg", stock: "Low Stock · 3 left", qty: 3 }
          ]
        },
        {
          id: "cb-cream",
          name: "Cream Biscuit",
          diet: "Veg",
          price: 30,
          stock: "In Stock",
          image: creamBiscuitImg,
          description: "Cream sandwich biscuits.",
          variants: [
            { label: "Oreo", price: 30, diet: "Veg", stock: "In Stock", qty: 15 },
            { label: "Bourbon", price: 25, diet: "Veg", stock: "Low Stock · 4 left", qty: 4 }
          ]
        },
        {
          id: "cb-normal",
          name: "Normal Biscuit",
          diet: "Veg",
          price: 15,
          stock: "In Stock",
          image: normalBiscuitImg,
          description: "Tea-time biscuits.",
          variants: [
            { label: "Tiger", price: 15, diet: "Veg", stock: "In Stock", qty: 18 },
            { label: "Marie Gold", price: 15, diet: "Veg", stock: "Low Stock · 5 left", qty: 5 }
          ]
        }
      ],
      Drinks: [
        {
          id: "dr-tea",
          name: "Tea",
          diet: "Veg",
          price: 18,
          prepTime: "Prep: ~3 mins · Counter Pickup",
          isFreshPrep: true,
          image: chaiGlassImg,
          description: "Prepared fresh at counter.",
          variants: [
            { label: "Normal", price: 18, diet: "Veg", stock: "Prep: ~3 mins", qty: 99 },
            { label: "Ginger", price: 22, diet: "Veg", stock: "Prep: ~4 mins", qty: 99 },
            { label: "Lemon", price: 20, diet: "Veg", stock: "Prep: ~3 mins", qty: 99 }
          ]
        },
        {
          id: "dr-coffee",
          name: "Coffee",
          diet: "Veg",
          price: 25,
          prepTime: "Prep: ~4 mins · Counter Pickup",
          isFreshPrep: true,
          image: coffeeImg,
          description: "Prepared fresh at counter.",
          variants: [
            { label: "Filter", price: 25, diet: "Veg", stock: "Prep: ~4 mins", qty: 99 },
            { label: "Cold", price: 45, diet: "Veg", stock: "Prep: ~5 mins", qty: 99 }
          ]
        },
        {
          id: "dr-juice-bottle",
          name: "Bottle Juice",
          diet: "Veg",
          price: 40,
          stock: "In Stock",
          image: bottleJuiceImg,
          description: "Available juice flavors.",
          variants: [
            { label: "Mango", price: 40, diet: "Veg", stock: "In Stock", qty: 10 },
            { label: "Orange", price: 40, diet: "Veg", stock: "Low Stock · 2 left", qty: 2 },
            { label: "Grape", price: 40, diet: "Veg", stock: "Out of Stock", qty: 0 }
          ]
        },
        {
          id: "dr-juice-can",
          name: "Can Juice",
          diet: "Veg",
          price: 35,
          stock: "Low Stock · 3 left",
          image: canJuiceImg,
          description: "Available juice flavors.",
          variants: [
            { label: "Mango", price: 35, diet: "Veg", stock: "In Stock", qty: 8 },
            { label: "Orange", price: 35, diet: "Veg", stock: "Low Stock · 2 left", qty: 2 },
            { label: "Apple", price: 35, diet: "Veg", stock: "Out of Stock", qty: 0 }
          ]
        },
        {
          id: "dr-juice-packet",
          name: "Packet Juice",
          diet: "Veg",
          price: 25,
          stock: "In Stock",
          image: packetJuiceImg,
          description: "Available juice flavors.",
          variants: [
            { label: "Mango", price: 25, diet: "Veg", stock: "In Stock", qty: 12 },
            { label: "Orange", price: 25, diet: "Veg", stock: "Low Stock · 4 left", qty: 4 },
            { label: "Lemon", price: 20, diet: "Veg", stock: "In Stock", qty: 14 }
          ]
        },
        {
          id: "dr-water",
          name: "Bottle Water",
          diet: "Veg",
          price: 20,
          stock: "In Stock",
          image: waterImg,
          description: "Ice Water & Cool Water.",
          variants: [
            { label: "Ice Water", price: 25, diet: "Veg", stock: "Low Stock · 5 left", qty: 5 },
            { label: "Cool Water", price: 20, diet: "Veg", stock: "In Stock", qty: 20 }
          ]
        }
      ]
    }
  },
  Cafe: {
    aiName: "Cafe AI",
    tokenCategories: new Set(["Kitchen Meals", "Fresh Milkshakes", "Burgers & Fries"]),
    stockOnlyCategories: new Set(["Cafe Ice Creams"]),
    hubs: [
      { id: "cafe-meals", key: "Kitchen Meals", title: "Kitchen Meals", subtitle: "Parotta, Biryani, Noodles & Fried Rice", image: biryaniImg },
      { id: "cafe-shakes", key: "Fresh Milkshakes", title: "Fresh Milkshakes", subtitle: "Strawberry, Chocolate, Mango & Pineapple", image: cafeShakeImg },
      { id: "cafe-burgers", key: "Burgers & Fries", title: "Burgers, Fries & Chicken Lay's", subtitle: "Burgers, Wraps, Loaded Fries & Lay's", image: cafeFriesImg },
      { id: "cafe-icecream", key: "Cafe Ice Creams", title: "Scoop & Ice Creams", subtitle: "Scoop Bowls, Cones & Ice Bars", image: cafeScoopImg },
      { id: "cafe-drinks", key: "Drinks", title: "Fresh Juices & Brews", subtitle: "Glass Fresh Juices, Coffee & Tea", image: cafeFreshJuiceImg }
    ],
    items: {
      "Kitchen Meals": [
        {
          id: "cafe-parotta",
          name: "Parotta",
          diet: "Non-Veg",
          price: 85,
          prepTime: "Prep: ~12 mins · Cafe Kitchen",
          isFreshPrep: true,
          image: parottaImg,
          description: "Prepared fresh by Cafe kitchen on order.",
          variants: [
            { label: "Veg Parotta", price: 85, diet: "Veg", stock: "Prep: ~12 mins", qty: 99 },
            { label: "Egg Kothu Parotta", price: 105, diet: "Non-Veg", stock: "Prep: ~15 mins", qty: 99 },
            { label: "Chicken Kothu Parotta", price: 135, diet: "Non-Veg", stock: "Prep: ~18 mins", qty: 99 }
          ]
        },
        {
          id: "cafe-biryani",
          name: "Biryani",
          diet: "Non-Veg",
          price: 145,
          prepTime: "Prep: ~18 mins · Cafe Kitchen",
          isFreshPrep: true,
          image: biryaniImg,
          description: "Prepared fresh by Cafe kitchen on order.",
          variants: [
            { label: "Veg Biryani", price: 120, diet: "Veg", stock: "Prep: ~15 mins", qty: 99 },
            { label: "Egg Biryani", price: 135, diet: "Non-Veg", stock: "Prep: ~16 mins", qty: 99 },
            { label: "Chicken Biryani", price: 165, diet: "Non-Veg", stock: "Prep: ~20 mins", qty: 99 }
          ]
        },
        {
          id: "cafe-noodles",
          name: "Noodles",
          diet: "Non-Veg",
          price: 105,
          prepTime: "Prep: ~12 mins · Cafe Kitchen",
          isFreshPrep: true,
          image: mealsImg,
          description: "Wok-tossed noodles prepared on order.",
          variants: [
            { label: "Veg Noodles", price: 105, diet: "Veg", stock: "Prep: ~12 mins", qty: 99 },
            { label: "Egg Noodles", price: 115, diet: "Non-Veg", stock: "Prep: ~13 mins", qty: 99 },
            { label: "Chicken Noodles", price: 135, diet: "Non-Veg", stock: "Prep: ~15 mins", qty: 99 }
          ]
        },
        {
          id: "cafe-fried-rice",
          name: "Fried Rice",
          diet: "Non-Veg",
          price: 110,
          prepTime: "Prep: ~14 mins · Cafe Kitchen",
          isFreshPrep: true,
          image: cafeFriedRiceImg,
          description: "Freshly tossed fried rice with multiple options.",
          variants: [
            { label: "Veg Fried Rice", price: 110, diet: "Veg", stock: "Prep: ~12 mins", qty: 99 },
            { label: "Egg Fried Rice", price: 120, diet: "Non-Veg", stock: "Prep: ~14 mins", qty: 99 },
            { label: "Paneer Fried Rice", price: 130, diet: "Veg", stock: "Prep: ~14 mins", qty: 99 },
            { label: "Chicken Fried Rice", price: 145, diet: "Non-Veg", stock: "Prep: ~16 mins", qty: 99 }
          ]
        }
      ],
      "Fresh Milkshakes": [
        {
          id: "cafe-shake-all",
          name: "Signature Milkshakes",
          diet: "Veg",
          price: 75,
          prepTime: "Prep: ~5–7 mins · Blended Fresh",
          isFreshPrep: true,
          image: cafeShakeImg,
          description: "Strawberry, Chocolate, Mango & Pineapple.",
          variants: [
            { label: "Strawberry Milkshake", price: 75, diet: "Veg", stock: "Prep: ~5 mins", qty: 99 },
            { label: "Chocolate Milkshake", price: 80, diet: "Veg", stock: "Prep: ~5 mins", qty: 99 },
            { label: "Mango Milkshake", price: 80, diet: "Veg", stock: "Prep: ~6 mins", qty: 99 },
            { label: "Pineapple Milkshake", price: 75, diet: "Veg", stock: "Prep: ~7 mins", qty: 99 }
          ]
        }
      ],
      "Burgers & Fries": [
        {
          id: "cafe-burger",
          name: "Cafe Burgers & Wraps",
          diet: "Non-Veg",
          price: 95,
          prepTime: "Prep: ~8 mins · Grilled Fresh",
          isFreshPrep: true,
          image: cafeWrapImg,
          description: "Crispy burgers & loaded wraps.",
          variants: [
            { label: "Veg Crispy Burger", price: 85, diet: "Veg", stock: "Prep: ~7 mins", qty: 99 },
            { label: "Chicken Crunch Burger", price: 125, diet: "Non-Veg", stock: "Prep: ~9 mins", qty: 99 },
            { label: "Chicken Wrap", price: 105, diet: "Non-Veg", stock: "Prep: ~8 mins", qty: 99 }
          ]
        },
        {
          id: "cafe-fries",
          name: "Fries & Loaded Fries",
          diet: "Non-Veg",
          price: 90,
          prepTime: "Prep: ~7 mins · Crispy Batch",
          isFreshPrep: true,
          image: cafeLoadedFriesImg,
          description: "Classic fries, loaded fries & chicken fries.",
          variants: [
            { label: "Classic Salted Fries", price: 75, diet: "Veg", stock: "Prep: ~6 mins", qty: 99 },
            { label: "Loaded Cheese Fries", price: 110, diet: "Veg", stock: "Prep: ~8 mins", qty: 99 },
            { label: "Chicken Fries", price: 125, diet: "Non-Veg", stock: "Prep: ~9 mins", qty: 99 }
          ]
        },
        {
          id: "cafe-chicken-lays",
          name: "Chicken Lay's",
          diet: "Non-Veg",
          price: 35,
          prepTime: "Prep: ~3–5 mins · Freshly Seasoned",
          isFreshPrep: true,
          isPrepQuota: true,
          image: cafeChickenLaysImg,
          description: "Chicken-flavored Lay's prepared with fresh seasoning & quota tracking.",
          variants: [
            { label: "Chicken Masala Lay's", price: 35, diet: "Non-Veg", stock: "Prep: ~3 mins · Quota: 20", qty: 20 },
            { label: "Peri-Peri Chicken Lay's", price: 35, diet: "Non-Veg", stock: "Prep: ~5 mins · Quota: 15", qty: 15 }
          ]
        }
      ],
      "Cafe Ice Creams": [
        {
          id: "cafe-scoop",
          name: "Scoop Ice Cream",
          diet: "Veg",
          price: 65,
          stock: "Scoop Counter",
          image: cafeScoopImg,
          description: "Freshly scooped ice cream bowls.",
          variants: [
            { label: "Vanilla Scoop", price: 55, diet: "Veg", stock: "In Stock", qty: 15 },
            { label: "Chocolate Scoop", price: 65, diet: "Veg", stock: "In Stock", qty: 12 },
            { label: "Mango Scoop", price: 70, diet: "Veg", stock: "Low Stock · 3 left", qty: 3 },
            { label: "Pista Scoop", price: 75, diet: "Veg", stock: "In Stock", qty: 9 }
          ]
        },
        {
          id: "cafe-cone",
          name: "Cone Ice Cream",
          diet: "Veg",
          price: 50,
          stock: "In Stock",
          image: iceCreamConeImg,
          description: "Waffle & crispy cones.",
          variants: [
            { label: "Choco Cone", price: 50, diet: "Veg", stock: "In Stock", qty: 10 },
            { label: "Butterscotch Cone", price: 55, diet: "Veg", stock: "Low Stock · 2 left", qty: 2 }
          ]
        },
        {
          id: "cafe-bar",
          name: "Ice Bars",
          diet: "Veg",
          price: 40,
          stock: "In Stock",
          image: iceCreamPopImg,
          description: "Choco & fruit ice bars.",
          variants: [
            { label: "Choco Bar", price: 45, diet: "Veg", stock: "In Stock", qty: 11 },
            { label: "Orange Bar", price: 30, diet: "Veg", stock: "In Stock", qty: 14 }
          ]
        }
      ],
      Drinks: [
        {
          id: "cafe-fresh-juice",
          name: "Fresh Glass Juice",
          diet: "Veg",
          price: 55,
          prepTime: "Prep: ~4–6 mins · Pressed Fresh",
          isFreshPrep: true,
          image: cafeFreshJuiceImg,
          description: "Freshly squeezed glass juices at the Cafe counter.",
          variants: [
            { label: "Orange Fresh Juice", price: 55, diet: "Veg", stock: "Prep: ~4 mins", qty: 99 },
            { label: "Mango Fresh Juice", price: 60, diet: "Veg", stock: "Prep: ~5 mins", qty: 99 },
            { label: "Pineapple Fresh Juice", price: 55, diet: "Veg", stock: "Prep: ~5 mins", qty: 99 }
          ]
        },
        {
          id: "cafe-coffee",
          name: "Cafe Coffee & Tea",
          diet: "Veg",
          price: 35,
          prepTime: "Prep: ~3–5 mins · Barista Counter",
          isFreshPrep: true,
          image: coffeeImg,
          description: "Filter coffee, cold coffee & hot tea.",
          variants: [
            { label: "Filter Coffee", price: 35, diet: "Veg", stock: "Prep: ~4 mins", qty: 99 },
            { label: "Cold Coffee", price: 65, diet: "Veg", stock: "Prep: ~5 mins", qty: 99 },
            { label: "Ginger Tea", price: 25, diet: "Veg", stock: "Prep: ~3 mins", qty: 99 }
          ]
        }
      ]
    }
  }
};

const PICKUP_SLOTS = ["10:45 AM (Morning Break)", "12:30 PM (Lunch Break)", "02:50 PM (Evening Break)"];
const PAYMENT_METHODS = ["GPay (Online)", "Debit Card", "Credit Card"];
const ORDER_STAGES = ["Placed", "Preparing", "Ready for Pickup", "Received"];
const STAFF_STAGES = ORDER_STAGES.slice(0, 3);

const STORAGE_KEYS = {
  user: "campusbite_user_v1",
  users: "campusbite_users_v1",
  ordersByVenue: {
    Canteen: "campusbite_orders_canteen_v1",
    Cafe: "campusbite_orders_cafe_v1"
  },
  completedByVenue: {
    Canteen: "campusbite_completed_canteen_v1",
    Cafe: "campusbite_completed_cafe_v1"
  },
  stockByVenue: {
    Canteen: "campusbite_stock_canteen_v1",
    Cafe: "campusbite_stock_cafe_v1"
  }
};

const hasRegisteredBefore = () => {
  try {
    return (JSON.parse(localStorage.getItem(STORAGE_KEYS.users)) || []).length > 0;
  } catch {
    return false;
  }
};

const readStoredArray = (key) => {
  try {
    const raw = JSON.parse(localStorage.getItem(key));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
};

const readStoredStock = (key) => {
  try {
    const raw = JSON.parse(localStorage.getItem(key));
    return raw && typeof raw === "object" ? raw : {};
  } catch {
    return {};
  }
};

function StaffDesk({
  venue,
  categoryItems,
  orders,
  completedOrders,
  stockMap,
  isRefreshing,
  lastRefreshedAt,
  onConfirmOrder,
  onUpdateStage,
  onCompleteOrder,
  onUpdateStock,
  onRefreshOrders,
  onBackToMenu
}) {
  const [tab, setTab] = useState("orders");
  const [stageFilter, setStageFilter] = useState("All");
  const [catFilter, setCatFilter] = useState("All");
  const [searchStock, setSearchStock] = useState("");

  const flatStockRows = useMemo(() => {
    const rows = [];
    Object.entries(categoryItems).forEach(([category, items]) => {
      items.forEach((item) => {
        if (item.isFreshPrep && !item.isPrepQuota) return;
        if (item.variants?.length) {
          item.variants.forEach((v) => {
            const key = `${item.id}-${v.label}`;
            const live = stockMap[key];
            rows.push({
              key,
              category,
              label: `${item.name} · ${v.label}`,
              price: v.price,
              stock: live?.stock ?? v.stock ?? "In Stock",
              qty: live?.qty ?? v.qty ?? 10
            });
          });
        } else {
          const key = item.id;
          const live = stockMap[key];
          rows.push({
            key,
            category,
            label: item.name,
            price: item.price,
            stock: live?.stock ?? item.stock ?? "Available",
            qty: live?.qty ?? item.qty ?? 10
          });
        }
      });
    });
    return rows;
  }, [categoryItems, stockMap]);

  const activeOrders = orders.filter((o) => !o.isCompleted);
  const todayKey = new Date().toDateString();
  const todayCompleted = completedOrders.filter(
    (o) => new Date(o.completedAt || Date.now()).toDateString() === todayKey
  );
  const totalEarnedToday = todayCompleted.reduce((sum, o) => sum + Number(o.total || 0), 0);

  const filteredOrders = activeOrders.filter((o) =>
    stageFilter === "All" ? true : STAFF_STAGES[o.stageIndex] === stageFilter
  );

  const filteredStock = flatStockRows.filter((r) => {
    const matchCat = catFilter === "All" ? true : r.category === catFilter;
    const q = searchStock.trim().toLowerCase();
    const matchQ = !q || r.label.toLowerCase().includes(q) || r.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const activeCount = activeOrders.filter((o) => o.stageIndex < 2).length;
  const outCount = flatStockRows.filter((r) => r.qty <= 0 || r.stock === "Out of Stock").length;

  return (
    <main className="cb-orders-view">
      <div className="cb-orders-header">
        <div>
          <h2><ShieldCheck size={20} /> {venue} Staff Kitchen &amp; Stock Desk</h2>
          <small className="cb-staff-sub">
            Active: {activeCount} · Out of Stock: {outCount} · Completed Today: {todayCompleted.length} · Earned Today: ₹{totalEarnedToday}
            {lastRefreshedAt ? ` · Synced: ${lastRefreshedAt}` : ""}
          </small>
        </div>
        <div className="cb-chips">
          <button
            type="button"
            className={tab === "orders" ? "chip active" : "chip"}
            onClick={() => setTab("orders")}
          >
            Orders ({activeOrders.length})
          </button>
          <button
            type="button"
            className={tab === "completed" ? "chip active" : "chip"}
            onClick={() => setTab("completed")}
          >
            Completed Today ({todayCompleted.length})
          </button>
          <button
            type="button"
            className={tab === "stock" ? "chip active" : "chip"}
            onClick={() => setTab("stock")}
          >
            Edit Stock
          </button>
          <button type="button" className="chip" disabled={isRefreshing} onClick={onRefreshOrders}>
            <RefreshCw size={14} /> {isRefreshing ? "Refreshing..." : "Refresh"}
          </button>
          <button type="button" className="chip" onClick={onBackToMenu}>
            Menu
          </button>
        </div>
      </div>

      {tab === "orders" && (
        <>
          <div className="cb-chips" style={{ marginBottom: 14 }}>
            {["All", ...STAFF_STAGES].map((s) => (
              <button
                key={s}
                type="button"
                className={stageFilter === s ? "chip active" : "chip"}
                onClick={() => setStageFilter(s)}
              >
                {s}
              </button>
            ))}
          </div>

          {filteredOrders.length === 0 ? (
            <div className="cb-empty">No active {venue} orders in this stage right now.</div>
          ) : (
            <div className="cb-orders-list">
              {filteredOrders.map((order) => (
                <div className="cb-order-card" key={order.id}>
                  <div className="cb-order-top">
                    <div>
                      <h3>{order.studentName} ({order.rollNo})</h3>
                      <small>{order.pickupSlot} · {order.paymentMethod} · {order.createdAt}</small>
                    </div>
                    <strong>₹{order.total}</strong>
                  </div>
                  <p style={{ margin: "10px 0" }}>
                    {order.items.map((e) => `${e.qty}× ${e.item.name}`).join(", ")}
                  </p>
                  <div className="cb-stepper">
                    {STAFF_STAGES.map((stage, idx) => (
                      <div key={stage} className={idx <= order.stageIndex ? "step done" : "step"}>
                        <CheckCircle2 size={14} /> {stage}
                      </div>
                    ))}
                  </div>
                  <div className="cb-chips">
                    <button type="button" className="chip" onClick={() => onConfirmOrder(order)}>
                      {order.confirmedByStaff ? "Confirmed" : "Confirm Order"}
                    </button>
                    {STAFF_STAGES.map((stage, idx) => (
                      <button
                        key={stage}
                        type="button"
                        className={order.stageIndex === idx ? "chip active" : "chip"}
                        onClick={() => onUpdateStage(order.id, idx)}
                      >
                        {stage}
                      </button>
                    ))}
                    <button type="button" className="chip active" onClick={() => onCompleteOrder(order)}>
                      Done
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {tab === "completed" && (
        <div className="cb-orders-list">
          <div className="cb-order-card cb-token-card">
            <strong>{venue} Today&apos;s Earned Total: ₹{totalEarnedToday}</strong>
            <small className="cb-staff-sub">Finished orders today: {todayCompleted.length}</small>
          </div>
          {todayCompleted.length === 0 ? (
            <div className="cb-empty">No completed orders recorded today yet.</div>
          ) : (
            todayCompleted.map((order) => (
              <div className="cb-order-card" key={order.id}>
                <div className="cb-order-top">
                  <div>
                    <span className="token-pill">Received · #{order.token || order.id}</span>
                    <h3>{order.studentName} ({order.rollNo})</h3>
                    <small>
                      {order.pickupSlot} · {order.paymentMethod} · Finished: {order.completedTime || order.createdAt}
                    </small>
                  </div>
                  <strong>₹{order.total}</strong>
                </div>
                <p style={{ margin: "10px 0 0" }}>
                  {order.items.map((e) => `${e.qty}× ${e.item.name}`).join(", ")}
                </p>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "stock" && (
        <>
          <div className="cb-toolbar" style={{ marginBottom: 14 }}>
            <div className="cb-chips">
              {["All", ...Object.keys(categoryItems)].map((c) => (
                <button
                  key={c}
                  type="button"
                  className={catFilter === c ? "chip active" : "chip"}
                  onClick={() => setCatFilter(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="cb-filters">
              <input
                type="search"
                placeholder="Search stock item..."
                value={searchStock}
                onChange={(e) => setSearchStock(e.target.value)}
              />
            </div>
          </div>

          <div className="cb-orders-list">
            {filteredStock.map((row) => {
              const isOut = row.qty <= 0 || row.stock === "Out of Stock";
              return (
                <div className="cb-order-card cb-order-top" key={row.key}>
                  <div>
                    <span className="token-pill">{row.category}</span>
                    <h3 style={{ margin: "6px 0 2px" }}>{row.label}</h3>
                    <small>
                      ₹{row.price} · Qty: <strong>{row.qty}</strong> ·{" "}
                      <span className={isOut ? "cb-out-text" : "cb-in-text"}>{row.stock}</span>
                    </small>
                  </div>
                  <div className="cb-chips">
                    <button
                      type="button"
                      className="chip"
                      onClick={() => {
                        const nextQty = Math.max(0, row.qty - 1);
                        onUpdateStock(
                          row.key,
                          nextQty,
                          nextQty === 0
                            ? "Out of Stock"
                            : nextQty <= 4
                              ? `Low Stock · ${nextQty} left`
                              : "In Stock"
                        );
                      }}
                    >
                      -1
                    </button>
                    <button
                      type="button"
                      className="chip"
                      onClick={() => {
                        const nextQty = row.qty + 1;
                        onUpdateStock(
                          row.key,
                          nextQty,
                          nextQty <= 4 ? `Low Stock · ${nextQty} left` : "In Stock"
                        );
                      }}
                    >
                      +1
                    </button>
                    <button type="button" className="chip" onClick={() => onUpdateStock(row.key, 10, "In Stock")}>
                      In Stock
                    </button>
                    <button type="button" className="chip" onClick={() => onUpdateStock(row.key, 2, "Low Stock · 2 left")}>
                      Low
                    </button>
                    <button type="button" className="chip active" onClick={() => onUpdateStock(row.key, 0, "Out of Stock")}>
                      Out of Stock
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </main>
  );
}

export default function App() {
  const [venue, setVenue] = useState("Canteen");
  const [selectedType, setSelectedType] = useState(null);
  const [diet, setDiet] = useState("All");
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);

  const [variantModalItem, setVariantModalItem] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);

  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [pickupSlot, setPickupSlot] = useState(PICKUP_SLOTS[0]);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [checkoutError, setCheckoutError] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);
  const [paymentSuccessOrder, setPaymentSuccessOrder] = useState(null);

  const [ordersByVenue, setOrdersByVenue] = useState(() => ({
    Canteen: readStoredArray(STORAGE_KEYS.ordersByVenue.Canteen).filter((o) => !o.isCompleted),
    Cafe: readStoredArray(STORAGE_KEYS.ordersByVenue.Cafe).filter((o) => !o.isCompleted)
  }));

  const [completedByVenue, setCompletedByVenue] = useState(() => ({
    Canteen: readStoredArray(STORAGE_KEYS.completedByVenue.Canteen),
    Cafe: readStoredArray(STORAGE_KEYS.completedByVenue.Cafe)
  }));

  const [stockByVenue, setStockByVenue] = useState(() => ({
    Canteen: readStoredStock(STORAGE_KEYS.stockByVenue.Canteen),
    Cafe: readStoredStock(STORAGE_KEYS.stockByVenue.Cafe)
  }));

  const [activeView, setActiveView] = useState("menu");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefreshedAt, setLastRefreshedAt] = useState("");

  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiMessagesByVenue, setAiMessagesByVenue] = useState({
    Canteen: [
      {
        id: "welcome-canteen",
        role: "assistant",
        text: "Canteen AI ready! Ask about Canteen menu, prices, Tea/Coffee prep time, live stock, or break timings.",
        picks: []
      }
    ],
    Cafe: [
      {
        id: "welcome-cafe",
        role: "assistant",
        text: "Cafe AI ready! Ask about Parotta, Biryani, Noodles, Fried Rice options, Chicken Lay's quota & prep time, Milkshakes, Burgers, Fries, Scoops, or Fresh Juices.",
        picks: []
      }
    ]
  });

  const isStaff = user?.role === "staff";
  const currentConfig = MENU_CONFIG[venue] || MENU_CONFIG.Canteen;
  const aiLabel = currentConfig.aiName;
  const aiMessages = aiMessagesByVenue[venue] || [];
  const orders = ordersByVenue[venue] || [];
  const completedOrders = completedByVenue[venue] || [];
  const stockMap = stockByVenue[venue] || {};

  const buildAiReply = (rawPrompt) => {
    const q = rawPrompt.toLowerCase();

    if (isStaff) {
      const activeList = orders.filter((o) => !o.isCompleted);
      const preparingCount = activeList.filter((o) => o.stageIndex === 1).length;
      const readyCount = activeList.filter((o) => o.stageIndex === 2).length;
      const todayKey = new Date().toDateString();
      const todayEarned = completedOrders
        .filter((o) => new Date(o.completedAt || Date.now()).toDateString() === todayKey)
        .reduce((sum, o) => sum + Number(o.total || 0), 0);

      if (q.includes("earn") || q.includes("revenue") || q.includes("total")) {
        return {
          text: `${aiLabel} (Staff): Completed today: ${completedOrders.length} · Earned today: ₹${todayEarned}.`,
          picks: []
        };
      }

      if (q.includes("stock") || q.includes("quota") || q.includes("lays")) {
        const allItems = Object.values(currentConfig.items).flat();
        const outCount = allItems.filter((i) => i.stock === "Out of Stock" || i.qty === 0).length;
        return {
          text: `${aiLabel} (Staff): ${Object.keys(stockMap).length} custom stock updates saved · ${outCount} out-of-stock flags. Use Staff Desk → Edit Stock.`,
          picks: []
        };
      }

      return {
        text: `${aiLabel} (Staff): ${activeList.length} active orders (${preparingCount} preparing, ${readyCount} ready for pickup) · Completed today: ${completedOrders.length} · Earned today: ₹${todayEarned}.`,
        picks: []
      };
    }

    const allEntries = Object.entries(currentConfig.items).flatMap(([category, items]) =>
      items.map((item) => ({ ...item, category }))
    );

    if (q.includes("time") || q.includes("prep") || q.includes("shake") || q.includes("biryani") || q.includes("parotta") || q.includes("juice") || q.includes("fried rice") || q.includes("lays") || q.includes("quota")) {
      return {
        text:
          venue === "Cafe"
            ? "Cafe AI: Parotta/Noodles ~12–18 mins, Fried Rice ~12–16 mins, Biryani ~15–20 mins, Chicken Lay's ~3–5 mins (Quota: Masala 20, Peri-Peri 15), Fresh Milkshakes ~5–7 mins, Fresh Glass Juice ~4–6 mins, Burgers/Fries ~6–9 mins."
            : "Canteen AI: Tea ~3–4 mins, Coffee ~4–5 mins. Snacks & Meals use counter tokens.",
        picks: []
      };
    }

    if (q.includes("contact") || q.includes("timing") || q.includes("break") || q.includes("email") || q.includes("phone")) {
      return {
        text: `${aiLabel}: Student Amenity Block · Phone: +91 44 2235 0190 (Ext. 402) · Email: campuseats@college.edu · Breaks: 10:45 AM–11:00 AM, 12:30 PM–1:15 PM, 2:50 PM–3:00 PM.`,
        picks: []
      };
    }

    const matched = allEntries.filter((entry) => {
      const inName = entry.name.toLowerCase().includes(q);
      const inCat = entry.category.toLowerCase().includes(q);
      const inVariants = entry.variants?.some((v) => v.label.toLowerCase().includes(q));
      return inName || inCat || inVariants;
    });

    if (matched.length > 0) {
      const summary = matched
        .slice(0, 4)
        .map((m) => {
          if (m.isFreshPrep) return `${m.name} [${m.category}] — From ₹${m.price} · ${m.prepTime}`;
          const liveItem = stockMap[m.id];
          const status = liveItem?.stock ?? m.stock ?? "Token Order";
          return `${m.name} [${m.category}] — From ₹${m.price} · ${status}`;
        })
        .join(" | ");

      const tokenPicks = matched
        .filter((m) => currentConfig.tokenCategories.has(m.category))
        .slice(0, 3)
        .map((m) => ({
          id: m.id,
          name: m.name,
          price: m.price,
          image: m.image,
          category: m.category
        }));

      return { text: summary, picks: tokenPicks };
    }

    return {
      text: `${aiLabel}: Ask about ${venue} meals, fried rice options, chicken lay's quota, milkshakes, scoops, burgers, fries, fresh juices, prep times, or break timings.`,
      picks: []
    };
  };

  const loadVenueOrders = async (targetVenue = venue) => {
    try {
      const res = await fetch(
        `${API_URL}/api/orders?venue=${encodeURIComponent(targetVenue)}&t=${Date.now()}`,
        { cache: "no-store" }
      );
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.orders)) {
        const active = data.orders.filter((o) => !o.isCompleted);
        const done = data.orders
          .filter((o) => o.isCompleted)
          .map((o) => ({ ...o, isCompleted: true, stageIndex: ORDER_STAGES.length - 1 }));

        setOrdersByVenue((prev) => {
          const next = { ...prev, [targetVenue]: active };
          localStorage.setItem(STORAGE_KEYS.ordersByVenue[targetVenue], JSON.stringify(active));
          return next;
        });

        if (done.length) {
          setCompletedByVenue((prev) => {
            const existing = prev[targetVenue] || [];
            const merged = [...done, ...existing.filter((p) => !done.some((d) => d.id === p.id))];
            const next = { ...prev, [targetVenue]: merged };
            localStorage.setItem(STORAGE_KEYS.completedByVenue[targetVenue], JSON.stringify(merged));
            return next;
          });
        }
      }
    } catch {}
  };

  const loadVenueStock = async (targetVenue = venue) => {
    try {
      const res = await fetch(
        `${API_URL}/api/stock?venue=${encodeURIComponent(targetVenue)}&t=${Date.now()}`,
        { cache: "no-store" }
      );
      if (!res.ok) return;
      const data = await res.json();
      if (data?.stock && typeof data.stock === "object") {
        setStockByVenue((prev) => {
          const next = { ...prev, [targetVenue]: data.stock };
          localStorage.setItem(STORAGE_KEYS.stockByVenue[targetVenue], JSON.stringify(data.stock));
          return next;
        });
      }
    } catch {}
  };

  const handleRefreshAll = async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([loadVenueOrders(venue), loadVenueStock(venue)]);
    } finally {
      setOrdersByVenue((prev) => ({
        ...prev,
        [venue]: readStoredArray(STORAGE_KEYS.ordersByVenue[venue]).filter((o) => !o.isCompleted)
      }));
      setCompletedByVenue((prev) => ({
        ...prev,
        [venue]: readStoredArray(STORAGE_KEYS.completedByVenue[venue])
      }));
      setStockByVenue((prev) => ({
        ...prev,
        [venue]: readStoredStock(STORAGE_KEYS.stockByVenue[venue])
      }));
      setLastRefreshedAt(
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
      );
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadVenueOrders("Canteen");
    loadVenueOrders("Cafe");
    loadVenueStock("Canteen");
    loadVenueStock("Cafe");
  }, []);

  const handleConfirmOrder = async (order) => {
    const nextStage = Math.max(order.stageIndex, 1);
    setOrdersByVenue((prev) => {
      const updated = (prev[venue] || []).map((o) =>
        o.id === order.id ? { ...o, stageIndex: nextStage, confirmedByStaff: true } : o
      );
      localStorage.setItem(STORAGE_KEYS.ordersByVenue[venue], JSON.stringify(updated));
      return { ...prev, [venue]: updated };
    });
    try {
      await fetch(`${API_URL}/api/orders/${order.id}/confirm`, { method: "PATCH" });
    } catch {}
  };

  const handleUpdateOrderStage = async (orderId, stageIndex) => {
    setOrdersByVenue((prev) => {
      const updated = (prev[venue] || []).map((o) =>
        o.id === orderId ? { ...o, stageIndex, confirmedByStaff: true } : o
      );
      localStorage.setItem(STORAGE_KEYS.ordersByVenue[venue], JSON.stringify(updated));
      return { ...prev, [venue]: updated };
    });
    try {
      await fetch(`${API_URL}/api/orders/${orderId}/stage`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stageIndex })
      });
    } catch {}
  };

  const handleCompleteOrder = async (order) => {
    const completedEntry = {
      ...order,
      venue,
      isCompleted: true,
      confirmedByStaff: true,
      stageIndex: ORDER_STAGES.length - 1,
      completedAt: new Date().toISOString(),
      completedTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setOrdersByVenue((prev) => {
      const remaining = (prev[venue] || []).filter((o) => o.id !== order.id);
      localStorage.setItem(STORAGE_KEYS.ordersByVenue[venue], JSON.stringify(remaining));
      return { ...prev, [venue]: remaining };
    });

    setCompletedByVenue((prev) => {
      const nextList = [completedEntry, ...(prev[venue] || [])];
      localStorage.setItem(STORAGE_KEYS.completedByVenue[venue], JSON.stringify(nextList));
      return { ...prev, [venue]: nextList };
    });

    try {
      await fetch(`${API_URL}/api/orders/${order.id}/complete`, { method: "PATCH" });
    } catch {}
  };

  const handleUpdateStock = async (key, qty, stock) => {
    setStockByVenue((prev) => {
      const updated = { ...(prev[venue] || {}), [key]: { qty, stock } };
      localStorage.setItem(STORAGE_KEYS.stockByVenue[venue], JSON.stringify(updated));
      return { ...prev, [venue]: updated };
    });
    try {
      await fetch(`${API_URL}/api/stock/${encodeURIComponent(key)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ venue, qty, stock })
      });
    } catch {}
  };

  const isTokenCategory = selectedType ? currentConfig.tokenCategories.has(selectedType) : false;
  const isStockOnlyCategory = selectedType ? currentConfig.stockOnlyCategories.has(selectedType) : false;

  const currentCategoryItems = useMemo(() => {
    if (!selectedType) return [];
    const list = currentConfig.items[selectedType] || [];
    const q = search.trim().toLowerCase();
    return list
      .map((item) => {
        const liveItem = stockMap[item.id];
        const mergedVariants = item.variants?.map((v) => {
          const liveV = stockMap[`${item.id}-${v.label}`];
          return liveV ? { ...v, qty: liveV.qty, stock: liveV.stock } : v;
        });
        return {
          ...item,
          qty: liveItem?.qty ?? item.qty,
          stock: liveItem?.stock ?? item.stock,
          variants: mergedVariants
        };
      })
      .filter((item) => {
        const matchDiet =
          diet === "All" ||
          item.diet === diet ||
          (item.variants && item.variants.some((v) => v.diet === diet));
        const matchText =
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q);
        return matchDiet && matchText;
      });
  }, [selectedType, diet, search, stockMap, currentConfig]);

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0),
    [cart]
  );
  const cartCount = useMemo(() => cart.reduce((sum, entry) => sum + entry.qty, 0), [cart]);
  const totalTokensCount = orders.length + completedOrders.length;

  const goToVenueMenu = (targetVenue = venue) => {
    setVenue(targetVenue);
    setSelectedType(null);
    setActiveView("menu");
    setTimeout(() => {
      document.getElementById("canteen-categories")?.scrollIntoView({ behavior: "smooth" });
    }, 40);
  };

  const scrollToFooter = () => {
    document.getElementById("campus-footer")?.scrollIntoView({ behavior: "smooth" });
  };

  const addToTray = (entryItem) => {
    setCheckoutError("");
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === entryItem.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === entryItem.id ? { ...entry, qty: entry.qty + 1 } : entry
        );
      }
      return [...prev, { item: entryItem, qty: 1 }];
    });
  };

  const handleItemAction = (item, categoryKey = selectedType) => {
    const cat = categoryKey || Object.keys(currentConfig.items)[0];
    if (item.variants && item.variants.length) {
      setVariantModalItem({ ...item, _category: cat });
      setSelectedVariant(item.variants[0]);
      return;
    }
    if (!currentConfig.tokenCategories.has(cat) || item.stock === "Out of Stock" || item.qty === 0) return;
    addToTray({ id: item.id, name: item.name, price: item.price, image: item.image });
  };

  const confirmVariantToTray = () => {
    if (!variantModalItem || !selectedVariant) return;
    if (
      !currentConfig.tokenCategories.has(variantModalItem._category) ||
      selectedVariant.stock === "Out of Stock" ||
      selectedVariant.qty === 0
    ) {
      setVariantModalItem(null);
      setSelectedVariant(null);
      return;
    }
    addToTray({
      id: `${variantModalItem.id}-${selectedVariant.label}`,
      name: `${variantModalItem.name} · ${selectedVariant.label}`,
      price: selectedVariant.price,
      image: variantModalItem.image
    });
    setVariantModalItem(null);
    setSelectedVariant(null);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((entry) => (entry.item.id === id ? { ...entry, qty: entry.qty + delta } : entry))
        .filter((entry) => entry.qty > 0)
    );
  };

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.user);
    setUser(null);
    setCart([]);
    setShowCart(false);
    setPaymentSuccessOrder(null);
    setActiveView("menu");
  };

  const buildLocalTokenOrder = () => {
    const tokenNum = Math.floor(100 + Math.random() * 900);
    return {
      id: `local-${Date.now()}`,
      token: `${venue === "Cafe" ? "CF" : "CB"}-${tokenNum}`,
      venue,
      studentName: user.name,
      rollNo: user.registerNo || user.rollNo || user.phone || "Campus ID",
      items: cart,
      total: cartSubtotal,
      pickupSlot: `${pickupSlot} · ${venue} Counter`,
      paymentMethod,
      stageIndex: 0,
      confirmedByStaff: false,
      isCompleted: false,
      createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };
  };

  const saveOrdersLocally = (orderObj) => {
    setOrdersByVenue((prev) => {
      const nextList = [orderObj, ...(prev[venue] || [])];
      localStorage.setItem(STORAGE_KEYS.ordersByVenue[venue], JSON.stringify(nextList));
      return { ...prev, [venue]: nextList };
    });
  };

  const handlePlaceOrder = async () => {
    setCheckoutError("");
    if (!cart.length) {
      setCheckoutError("Your tray is empty.");
      return;
    }
    try {
      setPlacingOrder(true);
      const res = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          venue,
          studentName: user.name,
          rollNo: user.registerNo || user.rollNo || user.phone,
          items: cart,
          total: cartSubtotal,
          pickupSlot: `${pickupSlot} · ${venue} Counter`,
          paymentMethod
        })
      });
      if (!res.ok) throw new Error("Order failed");
      const created = await res.json();
      saveOrdersLocally(created);
      setCart([]);
      setShowCart(false);
      setPaymentSuccessOrder(created);
    } catch {
      const fallbackOrder = buildLocalTokenOrder();
      saveOrdersLocally(fallbackOrder);
      setCart([]);
      setShowCart(false);
      setPaymentSuccessOrder(fallbackOrder);
    } finally {
      setPlacingOrder(false);
    }
  };

  const askAi = (promptText) => {
    const prompt = promptText.trim();
    if (!prompt) return;
    const reply = buildAiReply(prompt);
    setAiMessagesByVenue((prev) => ({
      ...prev,
      [venue]: [
        ...(prev[venue] || []),
        { id: `u-${Date.now()}`, role: "user", text: prompt },
        { id: `a-${Date.now() + 1}`, role: "assistant", text: reply.text, picks: reply.picks }
      ]
    }));
  };

  const handleAiSubmit = (e) => {
    e.preventDefault();
    askAi(aiInput);
    setAiInput("");
  };

  const repeatOrder = (order) => {
    setCart(order.items.map((entry) => ({ ...entry })));
    setPickupSlot(PICKUP_SLOTS[0]);
    setShowCart(true);
  };

  if (!user) {
    return (
      <Loginpage
        initialMode={hasRegisteredBefore() ? "login" : "register"}
        onAuthSuccess={(profile) => {
          const normalized = { ...profile, role: profile?.role === "staff" ? "staff" : "student" };
          setUser(normalized);
          setActiveView(normalized.role === "staff" ? "staff" : "menu");
        }}
      />
    );
  }

  const activeHubMeta = currentConfig.hubs.find((h) => h.key === selectedType);
  const carouselSlides =
    venue === "Cafe"
      ? [
          currentConfig.hubs[1],
          currentConfig.hubs[4],
          currentConfig.hubs[0],
          currentConfig.hubs[2],
          currentConfig.hubs[3]
        ]
      : currentConfig.hubs.slice(0, 5);
  const modalIsToken = variantModalItem
    ? currentConfig.tokenCategories.has(variantModalItem._category)
    : false;

  return (
    <div className={`cb-app zone-${venue.toLowerCase()}`}>
      <header className="cb-nav">
        <div className="cb-brand">
          <span className="cb-logo-mark" aria-hidden="true">
            <Coffee size={20} strokeWidth={2.2} />
          </span>
          <div>
            <strong>CampusBite</strong>
            <small>{isStaff ? "STAFF DESK" : "SMART CANTEEN & CAFE"}</small>
          </div>
        </div>

        <div className="cb-venue-switch" role="tablist" aria-label="Campus Venue">
          <button
            type="button"
            role="tab"
            aria-selected={venue === "Canteen"}
            className={venue === "Canteen" ? "venue-btn active" : "venue-btn"}
            onClick={() => {
              setVenue("Canteen");
              setSelectedType(null);
              setCart([]);
              setActiveView("menu");
            }}
          >
            <UtensilsCrossed size={15} /> Canteen
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={venue === "Cafe"}
            className={venue === "Cafe" ? "venue-btn active" : "venue-btn"}
            onClick={() => {
              setVenue("Cafe");
              setSelectedType(null);
              setCart([]);
              setActiveView("menu");
            }}
          >
            <Coffee size={15} /> Cafe
          </button>
        </div>

        <div className="cb-nav-tabs">
          <button type="button" className={activeView === "menu" ? "active" : ""} onClick={() => goToVenueMenu(venue)}>
            {venue} Menu
          </button>
          {!isStaff && (
            <button
              type="button"
              className={activeView === "orders" ? "active" : ""}
              onClick={() => {
                loadVenueOrders(venue);
                setActiveView("orders");
              }}
            >
              Tokens ({totalTokensCount})
            </button>
          )}
          {isStaff && (
            <button
              type="button"
              className={activeView === "staff" ? "active" : ""}
              onClick={() => {
                handleRefreshAll();
                setActiveView("staff");
              }}
            >
              Staff Desk
            </button>
          )}
          <button type="button" onClick={scrollToFooter}>
            Contact
          </button>
        </div>

        <div className="cb-nav-actions">
          {!isStaff && (
            <button type="button" className="cb-cart-btn" onClick={() => setShowCart(true)}>
              <ShoppingBag size={16} /> Tray ({cartCount})
            </button>
          )}
          <button type="button" className="cb-user-pill" onClick={handleLogout} title="Logout">
            <LogOut size={15} /> {user.name.split(" ")[0]}
          </button>
        </div>
      </header>

      <section className="cb-hero">
        <div className="cb-hero-copy">
          <span className="cb-kicker">WELCOME TO THE FOOD SPOT</span>
          <h1>
            {venue === "Cafe"
              ? "Your Cafe Cravings, Just One Click Away."
              : "Your Campus Cravings, Just One Click Away."}
          </h1>
          <p className="cb-hero-sub">
            {venue === "Cafe"
              ? "Freshly made meals, milkshakes, scoops, burgers, and brews prepared for your break."
              : "From quick bites to delicious treats, discover your favorites and make every break a tasty one."}
          </p>
          {activeView === "menu" && (
            <button type="button" className="cb-hero-cta" onClick={() => goToVenueMenu(venue)}>
              ORDER YOUR FAVORITES →
            </button>
          )}
        </div>
      </section>

      {activeView === "staff" && isStaff ? (
        <StaffDesk
          venue={venue}
          categoryItems={currentConfig.items}
          orders={orders}
          completedOrders={completedOrders}
          stockMap={stockMap}
          isRefreshing={isRefreshing}
          lastRefreshedAt={lastRefreshedAt}
          onConfirmOrder={handleConfirmOrder}
          onUpdateStage={handleUpdateOrderStage}
          onCompleteOrder={handleCompleteOrder}
          onUpdateStock={handleUpdateStock}
          onRefreshOrders={handleRefreshAll}
          onBackToMenu={() => goToVenueMenu(venue)}
        />
      ) : activeView === "menu" ? (
        <main className="cb-full-main">
          <Carousel
            slides={carouselSlides}
            onSelectCategory={(key) => {
              setSelectedType(key);
              document.getElementById("canteen-categories")?.scrollIntoView({ behavior: "smooth" });
            }}
          />

          <section id="canteen-categories" className="cb-section-block">
            <div className="cb-section-head">
              <h2>{activeHubMeta ? activeHubMeta.title : `${venue} Categories`}</h2>
              {selectedType && (
                <button
                  type="button"
                  className="chip active"
                  onClick={() => {
                    setSelectedType(null);
                    setSearch("");
                  }}
                >
                  <ArrowLeft size={14} /> All Categories
                </button>
              )}
            </div>

            {!selectedType ? (
              <div className="cb-type-grid">
                {currentConfig.hubs.map((hub) => (
                  <button key={hub.id} type="button" className="cb-type-card" onClick={() => setSelectedType(hub.key)}>
                    <img src={hub.image} alt={hub.title} />
                    <div className="cb-type-overlay">
                      <h3>{hub.title}</h3>
                      <p>{hub.subtitle}</p>
                      <span className="cb-enter-cta">View Items →</span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <>
                <div className="cb-toolbar">
                  <div className="cb-filters">
                    <select value={diet} onChange={(e) => setDiet(e.target.value)}>
                      <option value="All">All</option>
                      <option value="Veg">Veg</option>
                      <option value="Non-Veg">Non-Veg</option>
                    </select>
                    <input
                      type="search"
                      placeholder={`Search in ${activeHubMeta.title}...`}
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                </div>

                <div className="cb-item-grid">
                  {currentCategoryItems.map((item) => {
                    const isOut = item.stock === "Out of Stock" || item.qty === 0;
                    const hasVariants = Boolean(item.variants && item.variants.length);
                    return (
                      <div
                        className="cb-item-card"
                        key={item.id}
                        onClick={() => hasVariants && handleItemAction(item)}
                        style={hasVariants ? { cursor: "pointer" } : undefined}
                      >
                        <img src={item.image} alt={item.name} />
                        <div className="cb-item-body">
                          <div className="cb-item-top">
                            <h3>{item.name}</h3>
                            <strong>{hasVariants ? `From ₹${item.price}` : `₹${item.price}`}</strong>
                          </div>
                          <p>{item.description}</p>
                          {item.isFreshPrep ? (
                            <span className="cb-stock-badge">{item.prepTime}</span>
                          ) : (
                            !isTokenCategory &&
                            item.stock && (
                              <span className={`cb-stock-badge ${isOut ? "out" : ""}`}>
                                {item.stock}
                              </span>
                            )
                          )}
                          {!isStaff && isTokenCategory && !hasVariants && (
                            <button
                              type="button"
                              className="cb-item-btn"
                              disabled={isOut}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleItemAction(item);
                              }}
                            >
                              {isOut ? "Out of Stock" : "Add to Tray"}
                            </button>
                          )}
                          {!isStaff && isTokenCategory && hasVariants && (
                            <button
                              type="button"
                              className="cb-item-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleItemAction(item);
                              }}
                            >
                              Choose Option
                            </button>
                          )}
                          {!isTokenCategory && hasVariants && !isStockOnlyCategory && (
                            <button
                              type="button"
                              className="cb-item-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleItemAction(item);
                              }}
                            >
                              View Options
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </section>
        </main>
      ) : (
        <main className="cb-orders-view">
          <div className="cb-orders-header">
            <h2><Receipt size={20} /> {venue} Order History</h2>
            <button type="button" className="chip active" onClick={() => goToVenueMenu(venue)}>
              Back to {venue}
            </button>
          </div>
          {totalTokensCount === 0 ? (
            <div className="cb-empty">No {venue} orders placed yet.</div>
          ) : (
            <div className="cb-orders-list">
              {[...orders, ...completedOrders].map((order) => (
                <div className="cb-order-card cb-token-card" key={order.id}>
                  <div className="cb-order-top">
                    <div>
                      <span className="token-pill">Token #{order.token}</span>
                      {order.isCompleted ? (
                        <span className="token-pill" style={{ marginLeft: 8 }}>Received</span>
                      ) : (
                        order.confirmedByStaff && (
                          <span className="token-pill" style={{ marginLeft: 8 }}>Confirmed by Staff</span>
                        )
                      )}
                      <h3>{order.studentName} ({order.rollNo})</h3>
                      <small>
                        {order.pickupSlot} · {order.paymentMethod} · {order.createdAt}
                        {order.isCompleted && order.completedTime ? ` · Received at ${order.completedTime}` : ""}
                      </small>
                    </div>
                    <strong>₹{order.total}</strong>
                  </div>
                  <div className="cb-stepper">
                    {ORDER_STAGES.map((stage, idx) => {
                      const isDone = order.isCompleted ? true : idx <= order.stageIndex;
                      return (
                        <div key={stage} className={isDone ? "step done" : "step"}>
                          <CheckCircle2 size={14} /> {stage}
                        </div>
                      );
                    })}
                  </div>
                  <div className="cb-order-footer">
                    <span>{order.items.map((entry) => `${entry.qty}× ${entry.item.name}`).join(", ")}</span>
                    <div className="cb-chips">
                      <button type="button" className="chip active" onClick={() => repeatOrder(order)}>
                        Reorder
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      )}

      {variantModalItem && (
        <div className="cb-drawer-backdrop glass" onClick={() => setVariantModalItem(null)}>
          <div className="cb-variant-modal glass-box" onClick={(e) => e.stopPropagation()}>
            <div className="cb-drawer-head">
              <h3>{variantModalItem.name}</h3>
              <button type="button" onClick={() => setVariantModalItem(null)}><X size={18} /></button>
            </div>
            <div className="cb-variant-list">
              {variantModalItem.variants.map((v) => {
                const active = selectedVariant?.label === v.label;
                const isOut = v.stock === "Out of Stock" || v.qty === 0;
                return (
                  <button
                    key={v.label}
                    type="button"
                    className={`cb-variant-option glass-option ${active ? "active" : ""}`}
                    onClick={() => setSelectedVariant(v)}
                  >
                    <div>
                      <span>{v.label}</span>
                      <small className={`cb-variant-stock ${isOut ? "out" : ""}`}>{v.stock}</small>
                    </div>
                    <strong>₹{v.price}</strong>
                  </button>
                );
              })}
            </div>
            {!isStaff && modalIsToken ? (
              <button
                type="button"
                className="cb-pay-btn"
                disabled={selectedVariant?.stock === "Out of Stock" || selectedVariant?.qty === 0}
                onClick={confirmVariantToTray}
              >
                {selectedVariant?.stock === "Out of Stock" || selectedVariant?.qty === 0
                  ? "Out of Stock"
                  : `Add to Tray · ₹${selectedVariant?.price}`}
              </button>
            ) : (
              <button type="button" className="cb-pay-btn" onClick={() => setVariantModalItem(null)}>
                Done
              </button>
            )}
          </div>
        </div>
      )}

      <div className="cb-ai-float-wrap">
        {aiOpen && (
          <aside className="cb-ai-panel floating">
            <div className="cb-ai-head">
              <Sparkles size={18} />
              <div>
                <h2>{aiLabel}</h2>
                <small>{isStaff ? `${venue} staff assistant` : `${venue} menu & prep times`}</small>
              </div>
              <button type="button" className="cb-ai-close" onClick={() => setAiOpen(false)} aria-label="Close AI">
                <X size={16} />
              </button>
            </div>
            <div className="cb-quick-prompts">
              {(isStaff
                ? ["Status", "Earnings", "Stock"]
                : venue === "Cafe"
                  ? ["Prep time", "Fried Rice", "Chicken Lay's", "Milkshake", "Juice"]
                  : ["Prep time", "Biryani", "Juice", "Lays"]
              ).map((q) => (
                <button key={q} type="button" onClick={() => askAi(q)}>{q}</button>
              ))}
            </div>
            <div className="cb-ai-feed">
              {aiMessages.map((msg) => (
                <div key={msg.id} className={`cb-msg ${msg.role}`}>
                  <p>{msg.text}</p>
                  {!isStaff && msg.picks && msg.picks.length > 0 && (
                    <div className="cb-picks">
                      {msg.picks.map((pick) => (
                        <button
                          key={pick.id}
                          type="button"
                          onClick={() => handleItemAction(pick, pick.category)}
                        >
                          + {pick.name} (₹{pick.price})
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <form className="cb-ai-form" onSubmit={handleAiSubmit}>
              <input
                type="text"
                placeholder={isStaff ? `Ask ${aiLabel} (staff)...` : `Ask ${aiLabel}...`}
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
              />
              <button type="submit" aria-label="Send prompt"><Send size={16} /></button>
            </form>
          </aside>
        )}
        <button type="button" className="cb-ai-fab" onClick={() => setAiOpen((prev) => !prev)}>
          <MessageSquare size={18} /> {aiOpen ? "Hide AI" : aiLabel}
        </button>
      </div>

      {!isStaff && showCart && (
        <div className="cb-drawer-backdrop" onClick={() => setShowCart(false)}>
          <aside className="cb-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cb-drawer-head">
              <h3>Your {venue} Tray</h3>
              <button type="button" onClick={() => setShowCart(false)}><X size={18} /></button>
            </div>
            {cart.length === 0 ? (
              <p className="cb-muted">No token items selected yet.</p>
            ) : (
              <div className="cb-cart-items">
                {cart.map(({ item, qty }) => (
                  <div className="cb-cart-row" key={item.id}>
                    <div>
                      <strong>{item.name}</strong>
                      <small>{venue} Token · ₹{item.price} each</small>
                    </div>
                    <div className="cb-qty">
                      <button type="button" onClick={() => updateQty(item.id, -1)}><Minus size={14} /></button>
                      <span>{qty}</span>
                      <button type="button" onClick={() => updateQty(item.id, 1)}><Plus size={14} /></button>
                      <button type="button" onClick={() => updateQty(item.id, -qty)}><Trash2 size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="cb-checkout-fields">
              <label>
                Pickup Slot
                <select value={pickupSlot} onChange={(e) => setPickupSlot(e.target.value)}>
                  {PICKUP_SLOTS.map((slot) => <option key={slot}>{slot}</option>)}
                </select>
              </label>
              <label>
                Payment Method
                <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                  {PAYMENT_METHODS.map((mode) => <option key={mode}>{mode}</option>)}
                </select>
              </label>
            </div>
            {checkoutError && <p className="cb-error">{checkoutError}</p>}
            <div className="cb-drawer-foot">
              <div>
                <span>Total Payable</span>
                <strong>₹{cartSubtotal}</strong>
              </div>
              <button type="button" className="cb-pay-btn" disabled={placingOrder} onClick={handlePlaceOrder}>
                {placingOrder ? "Processing Payment..." : "Pay & Get Token"}
              </button>
            </div>
          </aside>
        </div>
      )}

      {paymentSuccessOrder && (
        <div
          className="cb-drawer-backdrop solid-backdrop"
          onClick={() => {
            setPaymentSuccessOrder(null);
            setActiveView("orders");
          }}
        >
          <div className="cb-success-modal solid-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cb-success-icon">
              <CheckCircle2 size={46} />
            </div>
            <h3>Payment Successful!</h3>
            <p className="cb-muted">Show this token at the {venue} counter to collect your order.</p>
            <div className="cb-success-token">
              <span>TOKEN NUMBER</span>
              <strong>#{paymentSuccessOrder.token}</strong>
            </div>
            <div className="cb-success-meta">
              <span>Paid: ₹{paymentSuccessOrder.total}</span>
              <span>{paymentSuccessOrder.paymentMethod}</span>
            </div>
            <button
              type="button"
              className="cb-pay-btn"
              onClick={() => {
                setPaymentSuccessOrder(null);
                setActiveView("orders");
              }}
            >
              View Token &amp; Status
            </button>
          </div>
        </div>
      )}

      <footer id="campus-footer" className="cb-footer">
        <div className="cb-footer-grid">
          <div className="cb-footer-brand">
            <div className="cb-footer-logo-row">
              <span className="cb-logo-mark" aria-hidden="true">
                <Coffee size={20} strokeWidth={2.2} />
              </span>
              <div>
                <strong>CampusBite</strong>
                <small>COLLEGE CANTEEN &amp; CAFE</small>
              </div>
            </div>
            <p>Quick break tokens, fresh kitchen orders, and stock updates for students and staff.</p>
          </div>

          <div className="cb-footer-col">
            <h4>Quick Links</h4>
            <button type="button" onClick={() => goToVenueMenu(venue)}>
              {venue} Menu
            </button>
            {!isStaff && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    loadVenueOrders(venue);
                    setActiveView("orders");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  My Tokens
                </button>
                <button type="button" onClick={() => setShowCart(true)}>
                  Order Tray ({cartCount})
                </button>
              </>
            )}
            {isStaff && (
              <button
                type="button"
                onClick={() => {
                  handleRefreshAll();
                  setActiveView("staff");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Staff Desk
              </button>
            )}
          </div>

          <div className="cb-footer-col">
            <h4>Campus Contact</h4>
            <p>Student Amenity Block, Main Canteen &amp; Cafe</p>
            <p>Phone: +91 44 2235 0190 (Ext. 402)</p>
            <p>Email: campuseats@college.edu</p>
          </div>

          <div className="cb-footer-col">
            <h4>Break Timings</h4>
            <p>Morning Break: 10:45 AM – 11:00 AM</p>
            <p>Lunch Break: 12:30 PM – 1:15 PM</p>
            <p>Evening Break: 2:50 PM – 3:00 PM</p>
          </div>
        </div>

        <div className="cb-footer-bottom">
          <span>© 2026 CampusBite · Campus Dining Services</span>
          <span>For student &amp; staff token pickups</span>
        </div>
      </footer>
    </div>
  );
}