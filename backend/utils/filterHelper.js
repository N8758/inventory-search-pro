// ── Constants ────────────────────────────────────────────────────────────────
const MAX_PRICE_LIMIT = 1_000_000;

// ── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Safely parse a value to a finite, non-negative number.
 * Returns null if the value is empty/missing.
 * Throws a RangeError if the value is not a valid number.
 *
 * @param {*} value
 * @param {string} fieldName - Used in error messages
 * @returns {number|null}
 */
function parsePrice(value, fieldName) {
  if (value === undefined || value === null || value === "") return null;

  const parsed = Number(value);

  if (isNaN(parsed) || !isFinite(parsed)) {
    throw new RangeError(`"${fieldName}" must be a valid number. Got: "${value}"`);
  }

  if (parsed < 0) {
    throw new RangeError(`"${fieldName}" cannot be negative. Got: ${parsed}`);
  }

  if (parsed > MAX_PRICE_LIMIT) {
    throw new RangeError(
      `"${fieldName}" exceeds the maximum allowed value of ${MAX_PRICE_LIMIT}.`
    );
  }

  return parsed;
}

// ── Main filter function ─────────────────────────────────────────────────────

/**
 * Filter a product list by name query, category, and price range.
 *
 * @param {Array}  data                   - Full product list
 * @param {Object} filters                - Filter params (usually from req.query)
 * @param {string} [filters.q]            - Partial, case-insensitive name search
 * @param {string} [filters.category]     - Exact category match (case-insensitive)
 * @param {string|number} [filters.minPrice] - Minimum price (inclusive)
 * @param {string|number} [filters.maxPrice] - Maximum price (inclusive)
 * @returns {Array} Filtered product array
 */
function applyFilters(data, filters = {}) {
  // ── Guard: data must be an array ────────────────────────────────────────
  if (!Array.isArray(data)) {
    throw new TypeError("applyFilters: first argument must be an array.");
  }

  const { q, category, minPrice, maxPrice } = filters;

  // ── Parse and validate prices ───────────────────────────────────────────
  const min = parsePrice(minPrice, "minPrice");
  const max = parsePrice(maxPrice, "maxPrice");

  if (min !== null && max !== null && min > max) {
    throw new RangeError(
      `minPrice (${min}) cannot be greater than maxPrice (${max}).`
    );
  }

  // ── Prepare search terms once (not inside the loop) ────────────────────
  const searchText = q && q.trim() !== "" ? q.trim().toLowerCase() : null;
  const searchCategory =
    category && category.trim() !== "" ? category.trim().toLowerCase() : null;

  // ── Single-pass filter ──────────────────────────────────────────────────
  return data.filter((item) => {
    // 1. Name match
    if (searchText && !item.name.toLowerCase().includes(searchText)) {
      return false;
    }

    // 2. Category match
    if (searchCategory && item.category.toLowerCase() !== searchCategory) {
      return false;
    }

    // 3. Price range
    if (min !== null && item.price < min) return false;
    if (max !== null && item.price > max) return false;

    return true;
  });
}

module.exports = { applyFilters };