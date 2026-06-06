import React, { useState, useEffect } from "react";

export default function Navbar({ currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const menus = ["Home", "Experience", "Project", "About"];

  // Logika untuk mendeteksi dan mengubah tema pada body HTML
  const toggleTheme = () => {
    setIsLight(!isLight);
    if (!isLight) {
      document.body.classList.add("light-theme");
    } else {
      document.body.classList.remove("light-theme");
    }
  };

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        backgroundColor: "var(--bg-card)",
        borderBottom: "1px solid var(--border-color)",
        opacity: 0.95,
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "1rem 1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <a
          href="#"
          onClick={() => setCurrentPage("Home")}
          style={{
            fontSize: "1.3rem",
            fontWeight: 700,
            color: "var(--mint)",
            textDecoration: "none",
          }}
        >
          DHIYAU
        </a>

        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          {/* TOMBOL TOGGLE THEME */}
          <button
            onClick={toggleTheme}
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid var(--border-color)",
              color: "var(--text-main)",
              padding: "0.4rem 0.8rem",
              borderRadius: "20px",
              cursor: "pointer",
              fontSize: "0.9rem",
              display: "flex",
              alignItems: "center",
              gap: "0.3rem",
            }}
          >
            {isLight ? "🌙 Dark" : "☀️ Light"}
          </button>

          {/* Tombol HP */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              background: "none",
              border: "none",
              color: "var(--text-main)",
              fontSize: "1.3rem",
              cursor: "pointer",
              display: window.innerWidth <= 768 ? "block" : "none",
            }}
          >
            {isOpen ? "✕" : "☰"}
          </button>

          {/* Menu Navigasi */}
          <div
            style={{
              display: window.innerWidth > 768 || isOpen ? "flex" : "none",
              flexDirection: window.innerWidth <= 768 ? "column" : "row",
              gap: "1.5rem",
            }}
          >
            {menus.map((menu) => (
              <a
                key={menu}
                href="#"
                onClick={() => {
                  setCurrentPage(menu);
                  setIsOpen(false);
                }}
                style={{
                  color:
                    currentPage === menu ? "var(--mint)" : "var(--text-muted)",
                  textDecoration: "none",
                  fontSize: "0.9rem",
                  fontWeight: 500,
                  borderBottom:
                    currentPage === menu ? "2px solid var(--mint)" : "none",
                  paddingBottom: "4px",
                }}
              >
                {menu}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
