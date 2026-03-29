import ProductCard from "./ProductCard";

const styles = {
  wrapper: {
    width: "100%",
  },

  // ── Meta bar (count + sort) ─────────────────────────────────────────────
  metaBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "16px",
    flexWrap: "wrap",
    gap: "8px",
  },
  countText: {
    fontSize: "13px",
    fontFamily: "'DM Sans', sans-serif",
    color: "#6b7280",
    fontWeight: 500,
  },
  countHighlight: {
    color: "#111827",
    fontWeight: 600,
  },

  // ── Grid ────────────────────────────────────────────────────────────────
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "20px",
    width: "100%",
  },

  // ── Empty state ─────────────────────────────────────────────────────────
  empty: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "64px 24px",
    textAlign: "center",
    border: "1.5px dashed #e5e7eb",
    borderRadius: "16px",
    background: "#fafafa",
  },
  emptyIcon: {
    marginBottom: "16px",
    color: "#d1d5db",
  },
  emptyTitle: {
    fontSize: "16px",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 600,
    color: "#374151",
    marginBottom: "6px",
  },
  emptySubtitle: {
    fontSize: "14px",
    fontFamily: "'DM Sans', sans-serif",
    color: "#9ca3af",
    maxWidth: "260px",
    lineHeight: 1.6,
  },

  // ── Loading skeleton ────────────────────────────────────────────────────
  skeletonCard: {
    borderRadius: "14px",
    background: "#f3f4f6",
    height: "220px",
    position: "relative",
    overflow: "hidden",
  },
};

// ── Skeleton shimmer (CSS injected once) ─────────────────────────────────────
const SHIMMER_STYLE = `
  @keyframes shimmer {
    0%   { transform: translateX(-100%); }
    100% { transform: translateX(100%);  }
  }
  .skeleton-shimmer::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent);
    animation: shimmer 1.4s infinite;
  }
`;

let shimmerInjected = false;
function injectShimmer() {
  if (shimmerInjected || typeof document === "undefined") return;
  const tag = document.createElement("style");
  tag.textContent = SHIMMER_STYLE;
  document.head.appendChild(tag);
  shimmerInjected = true;
}

// ── Sub-components ────────────────────────────────────────────────────────────
function EmptyState({ message }) {
  return (
    <div style={styles.empty} role="status" aria-live="polite">
      <span style={styles.emptyIcon}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          <line x1="8" y1="11" x2="14" y2="11"/>
        </svg>
      </span>
      <p style={styles.emptyTitle}>No products found</p>
      <p style={styles.emptySubtitle}>
        {message || "Try adjusting your search or clearing some filters."}
      </p>
    </div>
  );
}

function SkeletonGrid({ count = 6 }) {
  injectShimmer();
  return (
    <div style={styles.grid} aria-busy="true" aria-label="Loading products">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="skeleton-shimmer"
          style={{
            ...styles.skeletonCard,
            animationDelay: `${i * 0.08}s`,
          }}
        />
      ))}
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
/**
 * ProductList
 *
 * @param {Array}   data      - Array of product objects to display
 * @param {boolean} loading   - Show skeleton grid while true
 * @param {string}  message   - Custom empty-state message from the API
 */
export default function ProductList({ data = [], loading = false, message = "" }) {
  // Loading state → skeleton
  if (loading) {
    return (
      <div style={styles.wrapper}>
        <SkeletonGrid count={6} />
      </div>
    );
  }

  // Empty state
  if (!data.length) {
    return (
      <div style={styles.wrapper}>
        <EmptyState message={message} />
      </div>
    );
  }

  // Results
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
      <div style={styles.wrapper}>
        {/* Result count */}
        <div style={styles.metaBar}>
          <p style={styles.countText}>
            <span style={styles.countHighlight}>{data.length}</span>{" "}
            {data.length === 1 ? "product" : "products"} found
          </p>
        </div>

        {/* Product grid */}
        <div
          style={styles.grid}
          role="list"
          aria-label={`${data.length} products`}
        >
          {data.map((item) => (
            <div key={item.id} role="listitem">
              <ProductCard product={item} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}