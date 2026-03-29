// ── Config ───────────────────────────────────────────────────────────────────
const BASE_URL = import.meta.env.VITE_API_URL || "https://inventory-search-pro.onrender.com/api/search";
const DEFAULT_TIMEOUT_MS = 8000;

// ── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Fetch with an automatic timeout.
 * Throws a clear error if the request takes too long.
 *
 * @param {string} url
 * @param {number} ms - Timeout in milliseconds
 * @returns {Promise<Response>}
 */
async function fetchWithTimeout(url, ms = DEFAULT_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);

  try {
    const response = await fetch(url, { signal: controller.signal });
    return response;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Request timed out. Please try again.");
    }
    throw new Error("Network error. Please check your connection.");
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Strip out empty/undefined/null values from a filters object
 * so they don't end up as ?q=&category= in the URL.
 *
 * @param {Object} filters
 * @returns {Object}
 */
function cleanFilters(filters) {
  return Object.fromEntries(
    Object.entries(filters).filter(
      ([, value]) => value !== "" && value !== undefined && value !== null
    )
  );
}

// ── API calls ─────────────────────────────────────────────────────────────────

/**
 * Search products with optional filters.
 *
 * @param {Object} filters
 * @param {string} [filters.q]
 * @param {string} [filters.category]
 * @param {number|string} [filters.minPrice]
 * @param {number|string} [filters.maxPrice]
 * @returns {Promise<{ data: Array, count: number, filters: Object, message?: string }>}
 */
export async function searchAPI(filters = {}) {
  const cleaned = cleanFilters(filters);
  const query = new URLSearchParams(cleaned).toString();
  const url = `${BASE_URL}/search${query ? `?${query}` : ""}`;

  const response = await fetchWithTimeout(url);
  const json = await response.json();

  if (!response.ok) {
    throw new Error(json.message || `Server error (${response.status})`);
  }

  return {
    data: json.data,
    count: json.count,
    filters: json.filters ?? {},
    message: json.message ?? null,
  };
}

/**
 * Fetch all available product categories.
 *
 * @returns {Promise<string[]>}
 */
export async function getCategoriesAPI() {
  const response = await fetchWithTimeout(`${BASE_URL}/categories`);
  const json = await response.json();

  if (!response.ok) {
    throw new Error(json.message || `Server error (${response.status})`);
  }

  return json.data;
}
