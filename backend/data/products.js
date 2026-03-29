const products = [
  {
    id: 1,
    sku: "CLT-001",
    name: "Shirt",
    category: "Clothing",
    price: 500,
    stock: 120,
    supplier: "FashionDepot",
    condition: "new",
    tags: ["casual", "cotton"],
  },
  {
    id: 2,
    sku: "CLT-002",
    name: "Jeans",
    category: "Clothing",
    price: 1200,
    stock: 85,
    supplier: "DenimWorld",
    condition: "new",
    tags: ["denim", "casual"],
  },
  {
    id: 3,
    sku: "FTW-001",
    name: "Shoes",
    category: "Footwear",
    price: 2000,
    stock: 40,
    supplier: "StepUp",
    condition: "new",
    tags: ["formal", "leather"],
  },
  {
    id: 4,
    sku: "ACC-001",
    name: "Watch",
    category: "Accessories",
    price: 1500,
    stock: 30,
    supplier: "TimePiece Co.",
    condition: "refurbished",
    tags: ["analog", "metal"],
  },
  {
    id: 5,
    sku: "CLT-003",
    name: "T-Shirt",
    category: "Clothing",
    price: 300,
    stock: 200,
    supplier: "FashionDepot",
    condition: "new",
    tags: ["casual", "cotton"],
  },
  {
    id: 6,
    sku: "CLT-004",
    name: "Jacket",
    category: "Clothing",
    price: 2500,
    stock: 25,
    supplier: "WinterWear",
    condition: "new",
    tags: ["winter", "polyester"],
  },
  {
    id: 7,
    sku: "FTW-002",
    name: "Sandals",
    category: "Footwear",
    price: 800,
    stock: 60,
    supplier: "StepUp",
    condition: "new",
    tags: ["summer", "casual"],
  },
  {
    id: 8,
    sku: "ACC-002",
    name: "Cap",
    category: "Accessories",
    price: 200,
    stock: 150,
    supplier: "HeadGear Inc.",
    condition: "new",
    tags: ["casual", "cotton"],
  },
  {
    id: 9,
    sku: "ACC-003",
    name: "Belt",
    category: "Accessories",
    price: 400,
    stock: 90,
    supplier: "LeatherKraft",
    condition: "new",
    tags: ["leather", "formal"],
  },
  {
    id: 10,
    sku: "FTW-003",
    name: "Sneakers",
    category: "Footwear",
    price: 2200,
    stock: 55,
    supplier: "StepUp",
    condition: "new",
    tags: ["sports", "rubber"],
  },
  {
    id: 11,
    sku: "CLT-005",
    name: "Socks",
    category: "Clothing",
    price: 150,
    stock: 300,
    supplier: "ComfortWear",
    condition: "new",
    tags: ["cotton", "casual"],
  },
  {
    id: 12,
    sku: "ACC-004",
    name: "Backpack",
    category: "Accessories",
    price: 1800,
    stock: 35,
    supplier: "BagZone",
    condition: "new",
    tags: ["travel", "nylon"],
  },
  {
    id: 13,
    sku: "SPT-001",
    name: "Sports Shorts",
    category: "Sportswear",
    price: 650,
    stock: 110,
    supplier: "ActiveGear",
    condition: "new",
    tags: ["sports", "polyester"],
  },
  {
    id: 14,
    sku: "SPT-002",
    name: "Running Shoes",
    category: "Sportswear",
    price: 3500,
    stock: 20,
    supplier: "ActiveGear",
    condition: "new",
    tags: ["sports", "running"],
  },
  {
    id: 15,
    sku: "ACC-005",
    name: "Sunglasses",
    category: "Accessories",
    price: 999,
    stock: 45,
    supplier: "VisionPlus",
    condition: "refurbished",
    tags: ["summer", "uv-protection"],
  },
];

// ── Validate data integrity at startup ──────────────────────────────────────
products.forEach((p) => {
  if (typeof p.price !== "number" || p.price < 0)
    throw new Error(`Invalid price for product id ${p.id} (sku: ${p.sku})`);
  if (typeof p.stock !== "number" || p.stock < 0)
    throw new Error(`Invalid stock for product id ${p.id} (sku: ${p.sku})`);
});

// ── Derived helpers ─────────────────────────────────────────────────────────
const categories = [...new Set(products.map((p) => p.category))].sort();

// ── Search function ─────────────────────────────────────────────────────────
/**
 * Search products using optional filters.
 *
 * @param {Object} filters
 * @param {string}  [filters.q]         - Partial, case-insensitive product name match
 * @param {string}  [filters.category]  - Exact category match (case-insensitive)
 * @param {number|string} [filters.minPrice] - Minimum price (inclusive)
 * @param {number|string} [filters.maxPrice] - Maximum price (inclusive)
 * @returns {Array} Filtered list of products
 */
function searchProducts({ q = "", category = "", minPrice, maxPrice } = {}) {
  // Validate price range if both are provided
  if (
    minPrice !== undefined &&
    maxPrice !== undefined &&
    Number(minPrice) > Number(maxPrice)
  ) {
    throw new RangeError(
      `minPrice (${minPrice}) cannot be greater than maxPrice (${maxPrice})`
    );
  }

  return products.filter((p) => {
    const matchesQ =
      !q || p.name.toLowerCase().includes(q.trim().toLowerCase());

    const matchesCategory =
      !category ||
      p.category.toLowerCase() === category.trim().toLowerCase();

    const matchesMin =
      minPrice === undefined || minPrice === ""
        ? true
        : p.price >= Number(minPrice);

    const matchesMax =
      maxPrice === undefined || maxPrice === ""
        ? true
        : p.price <= Number(maxPrice);

    return matchesQ && matchesCategory && matchesMin && matchesMax;
  });
}

// ── Exports ─────────────────────────────────────────────────────────────────
module.exports = { products, categories, searchProducts };