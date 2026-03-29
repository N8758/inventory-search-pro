const { searchProducts: runSearch, categories } = require("../data/products");

// ── GET /search ──────────────────────────────────────────────────────────────
const searchProducts = (req, res) => {
  try {
    const { q, category, minPrice, maxPrice } = req.query;

    // ── Validate price inputs ─────────────────────────────────────────────
    if (minPrice !== undefined && isNaN(Number(minPrice))) {
      return res.status(400).json({
        success: false,
        message: "minPrice must be a valid number.",
      });
    }

    if (maxPrice !== undefined && isNaN(Number(maxPrice))) {
      return res.status(400).json({
        success: false,
        message: "maxPrice must be a valid number.",
      });
    }

    if (
      minPrice !== undefined &&
      maxPrice !== undefined &&
      Number(minPrice) > Number(maxPrice)
    ) {
      return res.status(400).json({
        success: false,
        message: `minPrice (${minPrice}) cannot be greater than maxPrice (${maxPrice}).`,
      });
    }

    // ── Validate category if provided ─────────────────────────────────────
    if (category && !categories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: `Invalid category "${category}". Valid options: ${categories.join(", ")}.`,
      });
    }

    // ── Run search ────────────────────────────────────────────────────────
    const results = runSearch({ q, category, minPrice, maxPrice });

    // ── No results ────────────────────────────────────────────────────────
    if (results.length === 0) {
      return res.status(200).json({
        success: true,
        count: 0,
        message: "No products found matching your search.",
        data: [],
      });
    }

    // ── Success ───────────────────────────────────────────────────────────
    return res.status(200).json({
      success: true,
      count: results.length,
      filters: {
        q: q || null,
        category: category || null,
        minPrice: minPrice ? Number(minPrice) : null,
        maxPrice: maxPrice ? Number(maxPrice) : null,
      },
      data: results,
    });

  } catch (error) {
    // Handles RangeError from searchProducts (minPrice > maxPrice safety net)
    if (error instanceof RangeError) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    // Unexpected server errors
    console.error("[searchController] Unexpected error:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later.",
    });
  }
};

// ── GET /categories ──────────────────────────────────────────────────────────
const getCategories = (req, res) => {
  return res.status(200).json({
    success: true,
    count: categories.length,
    data: categories,
  });
};

module.exports = { searchProducts, getCategories };