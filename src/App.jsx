import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Experience from "./pages/Experience";
import Project from "./pages/Project";
import About from "./pages/About";

export default function App() {
  const [currentPage, setCurrentPage] = useState("Home");

  // Fungsi merender halaman aktif secara dinamis
  const renderPage = () => {
    switch (currentPage) {
      case "Home":
        return <Home setCurrentPage={setCurrentPage} />;
      case "Experience":
        return <Experience />;
      case "Project":
        return <Project />;
      case "About":
        return <About />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "var(--bg-dark)",
      }}
    >
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Halaman akan berubah di sini tanpa reload browser */}
      <div style={{ flexGrow: 1 }}>{renderPage()}</div>

      <Footer />
    </div>
  );
}
