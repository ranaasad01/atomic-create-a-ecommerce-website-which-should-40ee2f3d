export const APP_NAME = "ShopNow";
export const APP_TAGLINE = "Deals on Everything";
export const ACCENT_COLOR = "#FF9900";

export interface NavLink {
  label: string;
  href: string;
  type: "route" | "anchor";
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/", type: "route" },
  { label: "Today's Deals", href: "/products", type: "route" },
  { label: "Products", href: "/products", type: "route" },
  { label: "Cart", href: "/cart", type: "route" },
  { label: "Sign In", href: "/sign-in", type: "route" },
];

export const footerLinks = {
  "Get to Know Us": [
    { label: "About ShopNow", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Press Releases", href: "/press" },
    { label: "Investor Relations", href: "/investors" },
  ],
  "Make Money with Us": [
    { label: "Sell on ShopNow", href: "/sell" },
    { label: "Become an Affiliate", href: "/affiliate" },
    { label: "Advertise Your Products", href: "/advertise" },
    { label: "Self-Publish with Us", href: "/publish" },
  ],
  "Payment Products": [
    { label: "ShopNow Business Card", href: "/business-card" },
    { label: "Shop with Points", href: "/points" },
    { label: "Reload Your Balance", href: "/reload" },
    { label: "Currency Converter", href: "/currency" },
  ],
  "Let Us Help You": [
    { label: "Your Account", href: "/account" },
    { label: "Your Orders", href: "/orders" },
    { label: "Shipping Rates", href: "/shipping" },
    { label: "Returns & Replacements", href: "/returns" },
    { label: "Help", href: "/help" },
  ],
};

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  category: string;
  badge?: "Best Seller" | "New" | "Deal of the Day" | "Limited";
  brand: string;
  description: string;
  inStock: boolean;
  prime: boolean;
}

export const CATEGORIES = [
  { name: "Electronics", icon: "💻", href: "/products?category=electronics", image: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Arduino_ftdi_chip-1.jpg" },
  { name: "Fashion", icon: "👗", href: "/products?category=fashion", image: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Arduino_ftdi_chip-1.jpg" },
  { name: "Home & Garden", icon: "🏠", href: "/products?category=home", image: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Arduino_ftdi_chip-1.jpg" },
  { name: "Books", icon: "📚", href: "/products?category=books", image: "https://static01.nyt.com/images/2024/02/06/multimedia/FASHION-PREVIEW-gmkt/FASHION-PREVIEW-gmkt-mobileMasterAt3x.jpg?auto=webp&quality=90" },
  { name: "Sports", icon: "⚽", href: "/products?category=sports", image: "https://www.skh.com/wp-content/uploads/2025/02/landscape-iStock_000013964719Large-2.jpg" },
  { name: "Toys", icon: "🧸", href: "/products?category=toys", image: "https://collegeinfogeek.com/cdn-cgi/image/format=auto,slow-connection-quality=30,onerror=redirect/https://collegeinfogeek.com/wp-content/uploads/2018/11/Essential-Books.jpg" },
  { name: "Beauty", icon: "💄", href: "/products?category=beauty", image: "https://upload.wikimedia.org/wikipedia/commons/9/92/Youth-soccer-indiana.jpg" },
  { name: "Automotive", icon: "🚗", href: "/products?category=automotive", image: "http://www.manhattantoy.com/cdn/shop/files/Best_of_1.jpg?v=1755889395" },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    price: 279.99,
    originalPrice: 399.99,
    rating: 4.8,
    reviewCount: 12847,
    image: "https://graphics.secondipity.com/B2C/5409336_1.jpg",
    category: "electronics",
    badge: "Best Seller",
    brand: "Sony",
    description: "Industry-leading noise cancellation with 30-hour battery life and crystal-clear hands-free calling.",
    inStock: true,
    prime: true,
  },
  {
    id: "p2",
    name: "Apple AirPods Pro (2nd Generation)",
    price: 189.99,
    originalPrice: 249.00,
    rating: 4.7,
    reviewCount: 8923,
    image: "https://m.media-amazon.com/images/I/61sRKTAfrhL.jpg",
    category: "electronics",
    badge: "Deal of the Day",
    brand: "Apple",
    description: "Active Noise Cancellation, Transparency mode, Adaptive Audio, and up to 30 hours of battery life.",
    inStock: true,
    prime: true,
  },
  {
    id: "p3",
    name: "Samsung 65-Inch QLED 4K Smart TV",
    price: 897.99,
    originalPrice: 1299.99,
    rating: 4.6,
    reviewCount: 5412,
    image: "https://images.samsung.com/is/image/samsung/p6pim/us/qn65qef1afxza/gallery/us-qled-qef1-548500-qn65qef1afxza-547033865?$product-details-jpg$",
    category: "electronics",
    badge: "Deal of the Day",
    brand: "Samsung",
    description: "Quantum Dot technology delivers brilliant color and contrast. Alexa built-in for hands-free control.",
    inStock: true,
    prime: true,
  },
  {
    id: "p4",
    name: "Kindle Paperwhite (16 GB) — Now with a 6.8 inch display",
    price: 99.99,
    originalPrice: 139.99,
    rating: 4.9,
    reviewCount: 34201,
    image: "https://i.ebayimg.com/images/g/9ecAAOSwQZ1j9qSH/s-l1200.jpg",
    category: "electronics",
    badge: "Best Seller",
    brand: "Amazon",
    description: "The thinnest, lightest Kindle Paperwhite yet — with a flush-front design and 300 ppi glare-free display.",
    inStock: true,
    prime: true,
  },
  {
    id: "p5",
    name: "Levi's Men's 511 Slim Fit Jeans",
    price: 39.99,
    originalPrice: 69.50,
    rating: 4.5,
    reviewCount: 22103,
    image: "/images/levis-slim-fit-jeans.jpg",
    category: "fashion",
    badge: "Best Seller",
    brand: "Levi's",
    description: "Slim through the hip and thigh with a narrow leg opening. Made with stretch denim for all-day comfort.",
    inStock: true,
    prime: true,
  },
  {
    id: "p6",
    name: "Nike Air Max 270 Running Shoes",
    price: 89.95,
    originalPrice: 150.00,
    rating: 4.6,
    reviewCount: 9876,
    image: "/images/nike-air-max-running-shoes.jpg",
    category: "fashion",
    badge: "New",
    brand: "Nike",
    description: "Max Air unit in the heel delivers unrivaled, all-day comfort. Engineered mesh upper for breathability.",
    inStock: true,
    prime: true,
  },
  {
    id: "p7",
    name: "Instant Pot Duo 7-in-1 Electric Pressure Cooker",
    price: 59.99,
    originalPrice: 99.95,
    rating: 4.7,
    reviewCount: 45678,
    image: "https://m.media-amazon.com/images/I/71Z401LjFFL._AC_UF894,1000_QL80_.jpg",
    category: "home",
    badge: "Best Seller",
    brand: "Instant Pot",
    description: "7-in-1 multi-use programmable pressure cooker, slow cooker, rice cooker, steamer, sauté, yogurt maker, and warmer.",
    inStock: true,
    prime: true,
  },
  {
    id: "p8",
    name: "Dyson V15 Detect Cordless Vacuum Cleaner",
    price: 549.99,
    originalPrice: 749.99,
    rating: 4.8,
    reviewCount: 7234,
    image: "/images/dyson-cordless-vacuum-cleaner.jpg",
    category: "home",
    badge: "New",
    brand: "Dyson",
    description: "Laser reveals microscopic dust. Automatically adapts suction to the task. Up to 60 minutes of run time.",
    inStock: true,
    prime: true,
  },
  {
    id: "p9",
    name: "Atomic Habits by James Clear",
    price: 11.98,
    originalPrice: 27.00,
    rating: 4.9,
    reviewCount: 89012,
    image: "/images/atomic-habits-book.jpg",
    category: "books",
    badge: "Best Seller",
    brand: "Avery",
    description: "An Easy and Proven Way to Build Good Habits and Break Bad Ones. The #1 New York Times bestseller.",
    inStock: true,
    prime: true,
  },
  {
    id: "p10",
    name: "LEGO Technic Bugatti Chiron Building Kit",
    price: 189.99,
    originalPrice: 349.99,
    rating: 4.8,
    reviewCount: 4521,
    image: "https://www.lego.com/cdn/cs/set/assets/blt0a9009b95130ef89/42222_Prod_en-gb.png?fit=bounds&format=jpg&quality=80&width=1500&height=1500&dpr=1",
    category: "toys",
    badge: "Deal of the Day",
    brand: "LEGO",
    description: "3,599 pieces. Authentic Bugatti Chiron model with working 8-speed gearbox and W16 engine with moving pistons.",
    inStock: true,
    prime: false,
  },
  {
    id: "p11",
    name: "Fitbit Charge 6 Fitness Tracker",
    price: 99.95,
    originalPrice: 159.95,
    rating: 4.4,
    reviewCount: 6789,
    image: "/images/fitbit-charge-fitness-tracker.jpg",
    category: "electronics",
    badge: "New",
    brand: "Fitbit",
    description: "Built-in GPS, heart rate tracking, sleep monitoring, and 7-day battery life. Works with Android and iOS.",
    inStock: true,
    prime: true,
  },
  {
    id: "p12",
    name: "Neutrogena Hydro Boost Water Gel Moisturizer",
    price: 14.97,
    originalPrice: 22.99,
    rating: 4.6,
    reviewCount: 31456,
    image: "/images/neutrogena-hydro-boost-moisturizer.jpg",
    category: "beauty",
    badge: "Best Seller",
    brand: "Neutrogena",
    description: "Hyaluronic acid gel moisturizer absorbs quickly to quench dry skin and keep it looking smooth and supple.",
    inStock: true,
    prime: true,
  },
];