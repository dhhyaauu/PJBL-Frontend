import React from "react";

export default function Project() {
  // Array data projek asli milik Saffa
  const projects = [
    {
      title: "Aplikasi Pra-PKL",
      desc: "Sistem informasi atau aplikasi yang dirancang untuk membantu persiapan, pendataan, atau manajemen siswa sebelum memasuki masa Praktik Kerja Lapangan (PKL).",
      tags: ["Web App", "Manajemen", "RPL"],
      link: "https://github.com/dhhyaauu/Aplikasi-PraPKL",
    },
    {
      title: "Klasifikasi Nilai TKA",
      desc: "Projek program berbasis data untuk mengelompokkan atau mengklasifikasikan nilai Tes Kemampuan Akademik (TKA) siswa berdasarkan kategori tertentu secara otomatis.",
      tags: ["Klasifikasi", "Data", "Python/JS"],
      link: "https://github.com/dhhyaauu/Klasifikasi-Nilai-TKA",
    },
    {
      title: "PJBL Frontend Saffa",
      desc: "Projek berbasis pembelajaran (Project Based Learning) yang berfokus pada pengembangan antarmuka pengguna (Frontend) web yang responsif, rapi, dan interaktif.",
      tags: ["Frontend", "UI/UX", "HTML/CSS"],
      link: "https://github.com/dhhyaauu/PJBL-FRONTEND-SAFFA",
    },
    {
      title: "Klasifikasi Level Coding Siswa",
      desc: "Aplikasi cerdas yang berfungsi untuk menganalisis dan mengelompokkan tingkat kemampuan (level) pemrograman siswa berdasarkan indikator atau nilai tertentu.",
      tags: ["Analytics", "Coding Level", "Logic"],
      link: "https://github.com/dhhyaauu/Klasifikasi-Level-Coding-Siswa",
    },
    {
      title: "Klasifikasi Kualitas Kopi",
      desc: "Aplikasi cerdas yang berfungsi untuk menganalisis kualitas kopi.",
      tags: ["Analytics", "Coding Level", "Logic"],
      link: "https://github.com/dhhyaauu/Klasifikasi-Kualitas-Kopi",
    },
    {
      title: "Projek Webite",
      desc: "Tugas PJBL",
      tags: ["WEB", "UI/UX", "HTML/CSS"],
      link: "https://github.com/dhhyaauu/Proyek-Website-Saffa-Dhiya",
    },
  ];

  return (
    <main
      style={{ maxWidth: "1000px", margin: "0 auto", padding: "3rem 1.5rem" }}
    >
      <h1>My Projects</h1>
      <p
        style={{
          color: "var(--text-muted)",
          fontSize: "0.9rem",
          marginTop: "0.5rem",
        }}
      >
        Berikut adalah beberapa proyek rekayasa perangkat lunak dan analisis
        data yang telah saya kembangkan.
      </p>

      {/* Grid Layout Responsif */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "1.5rem",
          marginTop: "2.5rem",
        }}
      >
        {projects.map((proj, i) => (
          <div
            key={i}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              borderRadius: "12px",
              padding: "1.5rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "0.3s",
            }}
          >
            <div>
              {/* Judul Projek */}
              <h3
                style={{
                  color: "var(--text-main)",
                  marginBottom: "0.5rem",
                  fontSize: "1.2rem",
                }}
              >
                {proj.title}
              </h3>
              {/* Deskripsi */}
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.5,
                  marginBottom: "1.5rem",
                }}
              >
                {proj.desc}
              </p>
            </div>

            <div>
              {/* Tag Kategori / Teknologi */}
              <div
                style={{
                  display: "flex",
                  gap: "0.5rem",
                  marginBottom: "1.5rem",
                  flexWrap: "wrap",
                }}
              >
                {proj.tags.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: "0.7rem",
                      background: "rgba(45, 212, 191, 0.05)",
                      border: "1px solid rgba(45, 212, 191, 0.2)",
                      padding: "0.2rem 0.6rem",
                      borderRadius: "4px",
                      color: "var(--mint)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Tombol ke Repository GitHub Asli */}
              <a
                href={proj.link}
                target="_blank"
                rel="noreferrer"
                style={{
                  background: "#0f172a",
                  color: "white",
                  border: "1px solid var(--border-color)",
                  textAlign: "center",
                  textDecoration: "none",
                  padding: "0.6rem",
                  borderRadius: "6px",
                  fontSize: "0.85rem",
                  display: "block",
                  fontWeight: 500,
                  transition: "0.3s",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "var(--mint)";
                  e.target.style.color = "var(--bg-dark)";
                  e.target.style.borderColor = "var(--mint)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "#0f172a";
                  e.target.style.color = "white";
                  e.target.style.borderColor = "var(--border-color)";
                }}
              >
                Lihat di GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
