import React from "react";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border-color)",
        padding: "1.5rem 0",
        textAlign: "center",
        fontSize: "0.85rem",
        color: "var(--text-muted)",
        backgroundColor: "rgba(15, 23, 42, 0.5)",
        marginTop: "auto",
      }}
    >
      <p>© 2026 Saffa Dhiya - Portfolio</p>
    </footer>
  );
}
