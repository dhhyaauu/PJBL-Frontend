import React from "react";

export default function Home({ setCurrentPage }) {
  const skills = [
    { name: "HTML5", level: "Intermediate", icon: "🌐" },
    { name: "CSS / UI Design", level: "Intermediate", icon: "🎨" },
    { name: "JavaScript", level: "Learning", icon: "⚡" },
    { name: "React.js", level: "Learning", icon: "⚛️" },
    { name: "Vite", level: "Learning", icon: "🚀" },
    { name: "Git & GitHub", level: "Intermediate", icon: "🐙" },
  ];

  return (
    <main
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "3rem 1.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "3.5rem",
      }}
    >
      {/* HERO SECTION */}
      <section
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1.2rem",
          marginTop: "2rem",
        }}
      >
        <h1
          style={{
            fontSize: window.innerWidth > 768 ? "3.5rem" : "2.5rem",
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
          }}
        >
          Halo, saya{" "}
          <span style={{ color: "var(--mint)", position: "relative" }}>
            Saffa Dhiya Ur Rahma
          </span>
        </h1>

        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "1.1rem",
            lineHeight: 1.6,
            maxWidth: "600px",
            margin: 0,
          }}
        >
          Siswi Rekayasa Perangkat Lunak di SMKN 1 Purbalingga yang berfokus
          pada pengembangan antarmuka pengguna yang responsif dan interaktif,
          serta implementasi logika aplikasi untuk menciptakan pengalaman
          pengguna yang optimal. Singkat dan Padat.
        </p>

        <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
          <button
            onClick={() => setCurrentPage("Project")}
            style={{
              backgroundColor: "var(--mint)",
              color: "var(--bg-dark)",
              padding: "0.8rem 1.8rem",
              borderRadius: "8px",
              fontWeight: 600,
              border: "none",
              cursor: "pointer",
              fontSize: "0.9rem",
            }}
          >
            Lihat Projek Saya →
          </button>
          <button
            onClick={() => setCurrentPage("About")}
            style={{
              backgroundColor: "transparent",
              color: "var(--text-main)",
              padding: "0.8rem 1.8rem",
              borderRadius: "8px",
              fontWeight: 600,
              border: "1px solid var(--border-color)",
              cursor: "pointer",
              fontSize: "0.9rem",
            }}
          >
            Tentang Saya
          </button>
        </div>
      </section>

      {/* MINI STATS SECTION */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "1.5rem",
          borderTop: "1px solid var(--border-color)",
          borderBottom: "1px solid var(--border-color)",
          padding: "2rem 0",
        }}
      >
        <div>
          <h2
            style={{ color: "var(--mint)", fontSize: "2rem", fontWeight: 700 }}
          >
            4+
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.85rem",
              marginTop: "0.2rem",
            }}
          >
            Repositories di GitHub
          </p>
        </div>
        <div>
          <h2
            style={{ color: "var(--mint)", fontSize: "2rem", fontWeight: 700 }}
          >
            2+ Tahun
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.85rem",
              marginTop: "0.2rem",
            }}
          >
            Belajar Coding di RPL
          </p>
        </div>
        <div>
          <h2
            style={{ color: "var(--mint)", fontSize: "2rem", fontWeight: 700 }}
          >
            100%
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.85rem",
              marginTop: "0.2rem",
            }}
          >
            Semangat Belajar Hal Baru
          </p>
        </div>
      </section>

      {/* TECH STACK / SKILLS SECTION */}
      <section
        style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
      >
        <div>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 600 }}>
            Tech Stack & Tools
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.85rem",
              marginTop: "0.2rem",
            }}
          >
            Teknologi dan tools programming yang sering saya gunakan di sekolah
            maupun projek pribadi.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "1rem",
          }}
        >
          {skills.map((skill, index) => (
            <div
              key={index}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                padding: "1rem",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <span style={{ fontSize: "1.5rem" }}>{skill.icon}</span>
              <div>
                <h4
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--text-main)",
                    margin: 0,
                  }}
                >
                  {skill.name}
                </h4>
                <span
                  style={{
                    fontSize: "0.7rem",
                    color:
                      skill.level === "Advanced" ? "var(--mint)" : "#cbd5e1",
                    fontWeight: 500,
                  }}
                >
                  {skill.level}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
