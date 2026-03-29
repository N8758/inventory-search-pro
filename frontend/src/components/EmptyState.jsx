import { useState } from "react";

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "64px 32px",
    textAlign: "center",
    fontFamily: "'DM Sans', sans-serif",
    border: "1.5px dashed #e5e7eb",
    borderRadius: "20px",
    background: "#fafafa",
    width: "100%",
    boxSizing: "border-box",
  },

  // ── Icon circle ─────────────────────────────────────────────────────────
  iconCircle: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "#f3f4f6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "24px",
    flexShrink: 0,
  },

  // ── Text ────────────────────────────────────────────────────────────────
  title: {
    fontSize: "18px",
    fontWeight: 700,
    color: "#111827",
    margin: "0 0 8px 0",
    lineHeight: 1.3,
  },
  subtitle: {
    fontSize: "14px",
    fontWeight: 400,
    color: "#9ca3af",
    lineHeight: 1.7,
    maxWidth: "300px",
    margin: "0 0 28px 0",
  },

  // ── Suggestions ─────────────────────────────────────────────────────────
  suggestionsTitle: {
    fontSize: "11px",
    fontWeight: 600,
    color: "#d1d5db",
    textTransform: "uppercase",
    letterSpacing: "0.6px",
    marginBottom: "10px",
  },
  chips: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    justifyContent: "center",
    marginBottom: "28px",
  },
  chip: {
    padding: "6px 14px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: 500,
    border: "1.5px solid #e5e7eb",
    background: "#ffffff",
    color: "#6b7280",
    cursor: "pointer",
    transition: "border-color 0.15s, color 0.15s, background 0.15s",
    fontFamily: "'DM Sans', sans-serif",
  },
  chipHover: {
    borderColor: "#6366f1",
    color: "#6366f1",
    background: "#eef2ff",
  },

  // ── Reset button ─────────────────────────────────────────────────────────
  resetBtn: {
    padding: "10px 24px",
    fontSize: "14px",
    fontWeight: 600,
    fontFamily: "'DM Sans', sans-serif",
    color: "#ffffff",
    background: "#6366f1",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "background 0.15s ease",
  },
  resetBtnHover: {
    background: "#4f46e5",
  },
};

// ── Icon ──────────────────────────────────────────────────────────────────────
function NoResultsIcon() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#9ca3af"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
  );
}

// ── Suggestion chip ───────────────────────────────────────────────────────────
function Chip({ label, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      style={{ ...styles.chip, ...(hovered ? styles.chipHover : {}) }}
      onClick={() => onClick(label)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      type="button"
    >
      {label}
    </button>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
const DEFAULT_SUGGESTIONS = ["Shirt", "Shoes", "Watch", "Backpack", "Jacket"];

/**
 * EmptyState
 *
 * @param {string}    query        - What the user searched for (shown in subtitle)
 * @param {Function}  onReset      - Clears all filters when called
 * @param {Function}  onSuggest    - Called with suggestion string when a chip is clicked
 * @param {string[]}  suggestions  - Quick-search chips (defaults to popular items)
 */
export default function EmptyState({
  query = "",
  onReset,
  onSuggest,
  suggestions = DEFAULT_SUGGESTIONS,
}) {
  const [resetHovered, setResetHovered] = useState(false);

  const subtitle = query
    ? `No products matched "${query}". Try a different keyword or browse by category.`
    : "No products match your current filters. Try adjusting or clearing them.";

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <div
        style={styles.wrapper}
        role="status"
        aria-live="polite"
        aria-label="No results found"
      >
        {/* Icon */}
        <div style={styles.iconCircle}>
          <NoResultsIcon />
        </div>

        {/* Text */}
        <h3 style={styles.title}>No results found</h3>
        <p style={styles.subtitle}>{subtitle}</p>

        {/* Quick suggestions */}
        {onSuggest && suggestions.length > 0 && (
          <>
            <p style={styles.suggestionsTitle}>Try searching for</p>
            <div style={styles.chips}>
              {suggestions.map((s) => (
                <Chip key={s} label={s} onClick={onSuggest} />
              ))}
            </div>
          </>
        )}

        {/* Reset button */}
        {onReset && (
          <button
            style={{
              ...styles.resetBtn,
              ...(resetHovered ? styles.resetBtnHover : {}),
            }}
            onClick={onReset}
            onMouseEnter={() => setResetHovered(true)}
            onMouseLeave={() => setResetHovered(false)}
            type="button"
            aria-label="Clear all filters"
          >
            Clear all filters
          </button>
        )}
      </div>
    </>
  );
}