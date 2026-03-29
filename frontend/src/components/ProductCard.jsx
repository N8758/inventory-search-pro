const styles = {
  // ── Card shell ────────────────────────────────────────────────────────────
  card: {
    background: "#ffffff",
    border: "1.5px solid #f0f0f0",
    borderRadius: "16px",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    fontFamily: "'DM Sans', sans-serif",
    transition: "transform 0.18s ease, box-shadow 0.18s ease",
    cursor: "pointer",
    height: "100%",
  },
  cardHover: {
    transform: "translateY(-4px)",
    boxShadow: "0 12px 32px rgba(0,0,0,0.10)",
  },

  // ── Image area ────────────────────────────────────────────────────────────
  imageBox: {
    height: "140px",
    background: "linear-gradient(135deg, #f5f5f7 0%, #eaeaec 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    flexShrink: 0,
  },
  emoji: {
    fontSize: "44px",
    lineHeight: 1,
    userSelect: "none",
  },

  // ── Condition badge ───────────────────────────────────────────────────────
  badge: {
    position: "absolute",
    top: "10px",
    right: "10px",
    padding: "3px 9px",
    borderRadius: "20px",
    fontSize: "10px",
    fontWeight: 600,
    letterSpacing: "0.4px",
    textTransform: "uppercase",
  },

  // ── Body ──────────────────────────────────────────────────────────────────
  body: {
    padding: "14px 16px 16px",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    flexGrow: 1,
  },
  category: {
    fontSize: "11px",
    fontWeight: 600,
    color: "#6366f1",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  name: {
    fontSize: "15px",
    fontWeight: 600,
    color: "#111827",
    margin: 0,
    lineHeight: 1.3,
  },
  sku: {
    fontSize: "11px",
    color: "#b0b7c3",
    fontWeight: 400,
  },

  // ── Divider ───────────────────────────────────────────────────────────────
  divider: {
    height: "1px",
    background: "#f3f4f6",
    margin: "6px 0",
  },

  // ── Footer row ────────────────────────────────────────────────────────────
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "auto",
  },
  price: {
    fontSize: "18px",
    fontWeight: 700,
    color: "#111827",
    letterSpacing: "-0.3px",
  },
  stockRow: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    fontSize: "12px",
    fontWeight: 500,
  },
  stockDot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    flexShrink: 0,
  },

  // ── Tags ─────────────────────────────────────────────────────────────────
  tagsRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "5px",
    marginTop: "2px",
  },
  tag: {
    padding: "2px 8px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: 500,
    background: "#f3f4f6",
    color: "#6b7280",
  },
};

// ── Helpers ───────────────────────────────────────────────────────────────────

const CATEGORY_EMOJI = {
  clothing:    "👕",
  footwear:    "👟",
  accessories: "👜",
  sportswear:  "🏃",
};

function getCategoryEmoji(category = "") {
  return CATEGORY_EMOJI[category.toLowerCase()] || "📦";
}

function getStockMeta(stock) {
  if (stock === 0)  return { label: "Out of stock", color: "#ef4444", dot: "#ef4444" };
  if (stock <= 10)  return { label: `Only ${stock} left`, color: "#f97316", dot: "#f97316" };
  if (stock <= 50)  return { label: `${stock} in stock`, color: "#eab308", dot: "#eab308" };
  return               { label: `${stock} in stock`, color: "#22c55e", dot: "#22c55e" };
}

function getConditionStyle(condition = "new") {
  if (condition === "refurbished") {
    return { background: "#fef3c7", color: "#92400e" };
  }
  return { background: "#dcfce7", color: "#166534" };
}

function formatPrice(price) {
  return `₹${price.toLocaleString("en-IN")}`;
}

// ── Component ─────────────────────────────────────────────────────────────────
import { useState } from "react";

/**
 * ProductCard
 *
 * @param {{ id, sku, name, category, price, stock, condition, tags, supplier }} product
 */
export default function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false);

  const {
    name       = "Unknown Product",
    category   = "",
    price      = 0,
    stock      = 0,
    condition  = "new",
    sku        = "",
    tags       = [],
  } = product;

  const stockMeta     = getStockMeta(stock);
  const conditionStyle = getConditionStyle(condition);
  const isOutOfStock  = stock === 0;

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <div
        style={{
          ...styles.card,
          ...(hovered ? styles.cardHover : {}),
          ...(isOutOfStock ? { opacity: 0.65 } : {}),
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        role="article"
        aria-label={`${name}, ₹${price}`}
      >
        {/* Image / emoji area */}
        <div style={styles.imageBox}>
          <span style={styles.emoji}>{getCategoryEmoji(category)}</span>

          {/* Condition badge */}
          <span style={{ ...styles.badge, ...conditionStyle }}>
            {condition}
          </span>
        </div>

        {/* Card body */}
        <div style={styles.body}>
          {/* Category */}
          <span style={styles.category}>{category}</span>

          {/* Name */}
          <h3 style={styles.name}>{name}</h3>

          {/* SKU */}
          {sku && <span style={styles.sku}>SKU: {sku}</span>}

          {/* Tags */}
          {tags.length > 0 && (
            <div style={styles.tagsRow}>
              {tags.map((tag) => (
                <span key={tag} style={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div style={styles.divider} />

          {/* Price + Stock */}
          <div style={styles.footer}>
            <span style={styles.price}>{formatPrice(price)}</span>

            <span style={{ ...styles.stockRow, color: stockMeta.color }}>
              <span style={{ ...styles.stockDot, background: stockMeta.dot }} />
              {stockMeta.label}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}