import { useState, useCallback, useRef } from "react";
import { searchAPI, getCategoriesAPI } from "../services/api";

// ── useSearch ─────────────────────────────────────────────────────────────────
export default function useSearch() {
  const [data, setData]         = useState([]);
  const [count, setCount]       = useState(0);
  const [message, setMessage]   = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const [categories, setCategories] = useState([]);

  // Tracks the latest request so stale responses are ignored
  const latestRequestRef = useRef(0);

  // ── search ──────────────────────────────────────────────────────────────
  /**
   * Run a product search with the given filters.
   * Stale responses from previous calls are automatically discarded.
   *
   * @param {Object} filters - { q, category, minPrice, maxPrice }
   */
  const search = useCallback(async (filters = {}) => {
    const requestId = ++latestRequestRef.current;

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const { data: results, count: total, message: msg } = await searchAPI(filters);

      // Discard if a newer request has already fired
      if (requestId !== latestRequestRef.current) return;

      setData(results);
      setCount(total);
      setMessage(msg || "");
    } catch (err) {
      if (requestId !== latestRequestRef.current) return;

      setError(err.message || "Something went wrong. Please try again.");
      setData([]);
      setCount(0);
    } finally {
      if (requestId === latestRequestRef.current) {
        setLoading(false);
      }
    }
  }, []);

  // ── fetchCategories ─────────────────────────────────────────────────────
  /**
   * Load available categories for the dropdown.
   * Safe to call on mount — errors won't crash the page.
   */
  const fetchCategories = useCallback(async () => {
    try {
      const cats = await getCategoriesAPI();
      setCategories(cats);
    } catch {
      // Non-critical — dropdown just stays empty, search still works
      setCategories([]);
    }
  }, []);

  // ── reset ───────────────────────────────────────────────────────────────
  /**
   * Clear all results and errors back to initial state.
   */
  const reset = useCallback(() => {
    setData([]);
    setCount(0);
    setMessage("");
    setError("");
  }, []);

  return {
    // State
    data,
    count,
    message,
    loading,
    error,
    categories,
    // Actions
    search,
    fetchCategories,
    reset,
  };
}