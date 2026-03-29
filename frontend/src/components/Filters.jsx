import { useState } from "react";

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  wrapper: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "flex-end",
    gap: "12px",
    padding: "16px",
    background: "#ffffff",
    border: "1.5px solid #f0f0f0",
    borderRadius: "16px",
    fontFamily: "'DM Sans', sans-serif",
    boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
    marginBottom: "24px",
  },

  // ── Field group ─────────────────────────────────────────────────────────
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    flex: "1 1 160px",
    minWidth: "140px",
  },
  label: {
    fontSize: "11px",
    fontWeight: 600,
    color: "#9ca3af",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },

  // ── Shared input/select base ────────────────────────────────────────────
  inputBase: {
    width: "100%",
    padding: "10px 12px",
    fontSize: "14px",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 400,
    color: "#111827",
    background: "#f9fafb",
    borderWidth: "1.5px",           // ✅ 3 separate lines
borderStyle: "solid",
borderColor: "#e5e7eb",
    borderRadius: "10px",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease",
    appearance: "none",
    WebkitAppearance: "none",
  },
  inputFocused: {
    borderColor: "#6366f1",
    background: "#ffffff",
    boxShadow: "0 0 0 3px rgba(99,102,241,0.12)",
  },

  // ── Select wrapper (for custom arrow) ──────────────────────────────────
  selectWrapper: {
    position: "relative",
    width: "100%",
  },
  selectArrow: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    pointerEvents: "none",
    color: "#9ca3af",
  },

  // ── Price row ───────────────────────────────────────────────────────────
  priceRow: {
    display: "flex",
    alignItems: "flex-end",
    gap: "8px",
    flex: "2 1 280px",
    minWidth: "260px",
  },
  priceSep: {
    fontSize: "13px",
    color: "#d1d5db",
    fontWeight: 500,
    paddingBottom: "10px",
    flexShrink: 0,
  },

  // ── Error ───────────────────────────────────────────────────────────────
  error: {
    fontSize: "12px",
    color: "#ef4444",
    fontWeight: 500,
    marginTop: "2px",
  },

  // ── Buttons ─────────────────────────────────────────────────────────────
  btnRow: {
    display: "flex",
    gap: "8px",
    alignItems: "flex-end",
    flexShrink: 0,
  },
  searchBtn: {
    padding: "10px 22px",
    fontSize: "14px",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 600,
    color: "#ffffff",
    background: "#6366f1",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "background 0.15s ease, transform 0.1s ease",
    whiteSpace: "nowrap",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  searchBtnHover: {
    background: "#4f46e5",
  },
  searchBtnDisabled: {
    background: "#c7d2fe",
    cursor: "not-allowed",
    transform: "none",
  },
  resetBtn: {
    padding: "10px 14px",
    fontSize: "13px",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500,
    color: "#6b7280",
    background: "#f3f4f6",
    borderWidth: "1.5px",           // ✅ 3 separate lines
borderStyle: "solid",
borderColor: "#e5e7eb",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "background 0.15s ease, color 0.15s ease",
    whiteSpace: "nowrap",
  },
  resetBtnHover: {
    background: "#e5e7eb",
    color: "#374151",
  },
};

// ── Icons ─────────────────────────────────────────────────────────────────────
function ChevronDown() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

// ── FocusInput helper ─────────────────────────────────────────────────────────
function StyledInput({ label, error, ...props }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={styles.fieldGroup}>
      {label && <span style={styles.label}>{label}</span>}
      <input
        {...props}
        style={{
          ...styles.inputBase,
          ...(focused ? styles.inputFocused : {}),
          ...(error ? { borderColor: "#ef4444" } : {}),
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {error && <span style={styles.error}>{error}</span>}
    </div>
  );
}

function StyledSelect({ label, categories = [], ...props }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={styles.fieldGroup}>
      {label && <span style={styles.label}>{label}</span>}
      <div style={styles.selectWrapper}>
        <select
          {...props}
          style={{
            ...styles.inputBase,
            paddingRight: "36px",
            cursor: "pointer",
            ...(focused ? styles.inputFocused : {}),
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <span style={styles.selectArrow}><ChevronDown /></span>
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
/**
 * Filters
 *
 * @param {Object}   filters              - { category, minPrice, maxPrice }
 * @param {Function} setFilters           - State setter for filters object
 * @param {Function} onSearch             - Called when Search button is clicked
 * @param {Function} onReset              - Called when Reset button is clicked
 * @param {string[]} categories           - Dynamic category list from API
 * @param {boolean}  loading              - Disables buttons while searching
 */
export default function Filters({
  filters,
  setFilters,
  onSearch,
  onReset,
  categories = [],
  loading = false,
}) {
  const [searchHovered, setSearchHovered] = useState(false);
  const [resetHovered, setResetHovered]   = useState(false);

  // ── Validate price range ────────────────────────────────────────────────
  const minVal = filters.minPrice !== "" ? Number(filters.minPrice) : null;
  const maxVal = filters.maxPrice !== "" ? Number(filters.maxPrice) : null;
  const priceError =
    minVal !== null && maxVal !== null && minVal > maxVal
      ? "Min can't exceed max"
      : "";

  const isDisabled = loading || !!priceError;

  // ── Handlers ────────────────────────────────────────────────────────────
  const handleChange = (field) => (e) =>
    setFilters((prev) => ({ ...prev, [field]: e.target.value }));

  const handleReset = () => {
    setFilters({q: "", category: "", minPrice: "", maxPrice: "" });
    onReset?.();
  };

  const handleSearch = () => {
    if (!isDisabled) onSearch();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  // ── Render ──────────────────────────────────────────────────────────────
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      <div style={styles.wrapper} role="search" aria-label="Product filters">

        {/* Category */}
        <StyledSelect
          label="Category"
          categories={categories}
          value={filters.category}
          onChange={handleChange("category")}
          disabled={loading}
          aria-label="Filter by category"
        />

        {/* Price range */}
        <div style={styles.priceRow}>
          <StyledInput
            label="Min Price"
            type="number"
            placeholder="₹ 0"
            min={0}
            value={filters.minPrice}
            onChange={handleChange("minPrice")}
            onKeyDown={handleKeyDown}
            disabled={loading}
            aria-label="Minimum price"
            error={priceError ? " " : ""}
          />
          <span style={styles.priceSep}>—</span>
          <StyledInput
            label="Max Price"
            type="number"
            placeholder="₹ Any"
            min={0}
            value={filters.maxPrice}
            onChange={handleChange("maxPrice")}
            onKeyDown={handleKeyDown}
            disabled={loading}
            aria-label="Maximum price"
            error={priceError}
          />
        </div>

        {/* Action buttons */}
        <div style={styles.btnRow}>
          <button
            style={{
              ...styles.searchBtn,
              ...(searchHovered && !isDisabled ? styles.searchBtnHover : {}),
              ...(isDisabled ? styles.searchBtnDisabled : {}),
            }}
            onClick={handleSearch}
            onMouseEnter={() => setSearchHovered(true)}
            onMouseLeave={() => setSearchHovered(false)}
            disabled={isDisabled}
            aria-label="Apply filters and search"
          >
            <SearchIcon />
            {loading ? "Searching…" : "Search"}
          </button>

          <button
            style={{
              ...styles.resetBtn,
              ...(resetHovered ? styles.resetBtnHover : {}),
            }}
            onClick={handleReset}
            onMouseEnter={() => setResetHovered(true)}
            onMouseLeave={() => setResetHovered(false)}
            disabled={loading}
            aria-label="Reset all filters"
          >
            Reset
          </button>
        </div>
      </div>
    </>
  );
}