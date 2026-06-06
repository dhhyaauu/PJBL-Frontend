import React from "react";

export default function About() {
  return (
    <main
      style={{ maxWidth: "1000px", margin: "0 auto", padding: "4rem 1.5rem" }}
    >
      <h1 style={{ marginBottom: "3rem" }}>About Me</h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap", // Menggantikan window.innerWidth agar otomatis turun di layar HP
          gap: "4rem",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* AREA FOTO 3D POSTER */}
        <div
          style={{
            flexShrink: 0,
            transformStyle: "preserve-3d",
            cursor: "pointer",
            transition: "transform 0.3s ease", // Efek gerak foto biar mulus
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform =
              "rotateY(-20deg) rotateX(10deg) scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform =
              "rotateY(0deg) rotateX(0deg) scale(1)";
          }}
        >
          <img
            src="/saffa.png"
            alt="Saffa Dhiya"
            style={{
              width: "200px",
              height: "200px",
              borderRadius: "100px",
              objectFit: "cover",
              border: "3px solid var(--mint)",
              boxShadow: "var(--shadow-3d-glow)",
            }}
          />
        </div>

        {/* AREA TEKS CERITA */}
        <div
          style={{
            flexGrow: 1,
            flexBasis: "300px", // Mengatur ukuran minimal teks sebelum dia responsif turun ke bawah
            display: "flex",
            flexDirection: "column",
            gap: "1.2rem",
          }}
        >
          <p
            style={{
              fontSize: "1rem",
              color: "#cbd5e1",
              lineHeight: "1.7",
              margin: 0,
            }}
          >
            Halo! Saya seorang siswi di jurusan{" "}
            <strong style={{ color: "var(--mint)" }}>
              Rekayasa Perangkat Lunak (RPL) di SMKN 1 Purbalingga
            </strong>{" "}
            yang menyukai dunia web development. Saya menikmati proses mengubah
            desain menjadi website yang interaktif dan fungsional. Saat ini saya
            terus mengasah kemampuan dalam HTML, CSS, JavaScript, React, dan
            teknologi web modern lainnya melalui proyek pribadi maupun
            pembelajaran mandiri.
          </p>
          <blockquote
            style={{
              borderLeft: "4px solid var(--mint)",
              background: "var(--bg-card)",
              padding: "1.5rem",
              borderRadius: "0 16px 16px 0",
              fontStyle: "italic",
              boxShadow: "var(--shadow-3d)",
              margin: 0,
            }}
          >
            "Visi utama saya adalah membangun produk digital yang tidak hanya
            fungsional secara baris kode logika, melainkan juga memiliki
            estetika interaksi visual tingkat tinggi."
          </blockquote>
        </div>
      </div>
    </main>
  );
}
