import { useRef, useState } from "react";

const styles = {
  wrapper: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    width: "100%",
    maxWidth: "480px",
  },
  iconLeft: {
    position: "absolute",
    left: "14px",
    top: "50%",
    transform: "translateY(-50%)",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    color: "#9ca3af",
    transition: "color 0.2s ease",
  },
  input: {
    width: "100%",
    padding: "12px 42px 12px 42px",
    fontSize: "15px",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 400,
    color: "#111827",
    background: "#ffffff",
    borderWidth: "1.5px",           // ✅ 3 separate lines
borderStyle: "solid",
borderColor: "#e5e7eb",
    borderRadius: "12px",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
  },
  inputFocused: {
    borderColor: "#6366f1",
    boxShadow: "0 0 0 3px rgba(99,102,241,0.15), 0 1px 3px rgba(0,0,0,0.06)",
  },
  clearBtn: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "#f3f4f6",
    border: "none",
    borderRadius: "6px",
    width: "24px",
    height: "24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "#6b7280",
    padding: 0,
    transition: "background 0.15s ease, color 0.15s ease",
    flexShrink: 0,
  },
};

// ── Icons ────────────────────────────────────────────────────────────────────
function SearchIcon({ color = "currentColor" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function ClearIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

// ── Component ─────────────────────────────────────────────────────────────────
/**
 * SearchBar component
 *
 * @param {string}   value       - Controlled input value
 * @param {Function} onChange    - Called with new string value on every keystroke
 * @param {Function} onClear     - Called when user clicks the clear button
 * @param {string}   placeholder - Input placeholder text
 * @param {boolean}  disabled    - Disables the input when true (e.g. while loading)
 */
export default function SearchBar({
  value,
  onChange,
  onClear,
  placeholder = "Search products...",
  disabled = false,
}) {
  const [focused, setFocused] = useState(false);
  const [clearHovered, setClearHovered] = useState(false);
  const inputRef = useRef(null);

  const handleClear = () => {
    onChange("");
    onClear?.();
    inputRef.current?.focus();
  };

  const inputStyle = {
    ...styles.input,
    ...(focused ? styles.inputFocused : {}),
    ...(disabled ? { opacity: 0.5, cursor: "not-allowed" } : {}),
    paddingRight: value ? "42px" : "14px",
  };

  const iconColor = focused ? "#6366f1" : "#9ca3af";

  const clearBtnStyle = {
    ...styles.clearBtn,
    ...(clearHovered ? { background: "#e5e7eb", color: "#374151" } : {}),
  };

  return (
    <>
      {/* DM Sans font */}
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500&display=swap"
        rel="stylesheet"
      />

      <div style={styles.wrapper}>
        {/* Search icon */}
        <span style={{ ...styles.iconLeft, color: iconColor }}>
          <SearchIcon color={iconColor} />
        </span>

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          role="searchbox"
          aria-label="Search products"
          placeholder={placeholder}
          value={value}
          disabled={disabled}
          style={inputStyle}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoComplete="off"
          spellCheck={false}
        />

        {/* Clear button — only shown when there is a value */}
        {value && !disabled && (
          <button
            type="button"
            aria-label="Clear search"
            style={clearBtnStyle}
            onClick={handleClear}
            onMouseEnter={() => setClearHovered(true)}
            onMouseLeave={() => setClearHovered(false)}
          >
            <ClearIcon />
          </button>
        )}
      </div>
    </>
  );
}