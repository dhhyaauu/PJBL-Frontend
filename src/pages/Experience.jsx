import React, { useState, useEffect } from "react";

export default function Experience() {
  const [experiences, setExperiences] = useState(() => {
    const saved = localStorage.getItem("saffa_react_exp");
    return saved ? JSON.parse(saved) : [];
  });
  const [form, setForm] = useState({ org: "", role: "", year: "", desc: "" });

  useEffect(() => {
    localStorage.setItem("saffa_react_exp", JSON.stringify(experiences));
  }, [experiences]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setExperiences([...experiences, form]);
    setForm({ org: "", role: "", year: "", desc: "" });
  };

  const handleDelete = (index) => {
    setExperiences(experiences.filter((_, i) => i !== index));
  };

  return (
    <main
      style={{ maxWidth: "1000px", margin: "0 auto", padding: "2rem 1.5rem" }}
    >
      <h1 style={{ marginBottom: "1.5rem" }}>Experience</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: window.innerWidth > 768 ? "1fr 1.5fr" : "1fr",
          gap: "2.5rem",
        }}
      >
        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          style={{
            background: "var(--bg-card)",
            padding: "1.8rem",
            borderRadius: "12px",
            border: "1px solid var(--border-color)",
            height: "fit-content",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          <h3>Tambah Pengalaman</h3>
          <input
            type="text"
            placeholder="Nama Organisasi"
            value={form.org}
            onChange={(e) => setForm({ ...form, org: e.target.value })}
            required
            style={{
              width: "100%",
              background: "#0f172a",
              border: "1px solid var(--border-color)",
              padding: "0.6rem",
              borderRadius: "6px",
              color: "white",
            }}
          />
          <input
            type="text"
            placeholder="Posisi / Peran"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            required
            style={{
              width: "100%",
              background: "#0f172a",
              border: "1px solid var(--border-color)",
              padding: "0.6rem",
              borderRadius: "6px",
              color: "white",
            }}
          />
          <input
            type="text"
            placeholder="Tahun (Contoh: 2025)"
            value={form.year}
            onChange={(e) => setForm({ ...form, year: e.target.value })}
            required
            style={{
              width: "100%",
              background: "#0f172a",
              border: "1px solid var(--border-color)",
              padding: "0.6rem",
              borderRadius: "6px",
              color: "white",
            }}
          />
          <textarea
            placeholder="Deskripsi Singkat"
            value={form.desc}
            onChange={(e) => setForm({ ...form, desc: e.target.value })}
            rows="3"
            required
            style={{
              width: "100%",
              background: "#0f172a",
              border: "1px solid var(--border-color)",
              padding: "0.6rem",
              borderRadius: "6px",
              color: "white",
            }}
          ></textarea>
          <button
            type="submit"
            style={{
              background: "var(--mint)",
              color: "var(--bg-dark)",
              border: "none",
              padding: "0.7rem",
              borderRadius: "6px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Tambah
          </button>
        </form>

        {/* TIMELINE OUTPUT */}
        <div
          style={{
            borderLeft: "2px solid var(--border-color)",
            paddingLeft: "1.5rem",
          }}
        >
          {experiences.length === 0 ? (
            <p style={{ color: "var(--text-muted)", fontStyle: "italic" }}>
              Belum ada data.
            </p>
          ) : (
            experiences.map((exp, idx) => (
              <div
                key={idx}
                style={{
                  background: "var(--bg-card)",
                  padding: "1.2rem",
                  borderRadius: "10px",
                  border: "1px solid var(--border-color)",
                  marginBottom: "1.5rem",
                  position: "relative",
                }}
              >
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--mint)",
                    background: "rgba(45, 212, 191, 0.1)",
                    padding: "0.2rem 0.5rem",
                    borderRadius: "4px",
                  }}
                >
                  {exp.year}
                </span>
                <h3 style={{ marginTop: "0.5rem" }}>{exp.role}</h3>
                <h4 style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                  {exp.org}
                </h4>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "#cbd5e1",
                    marginTop: "0.5rem",
                  }}
                >
                  {exp.desc}
                </p>
                <button
                  onClick={() => handleDelete(idx)}
                  style={{
                    position: "absolute",
                    top: "1rem",
                    right: "1rem",
                    background: "#ef4444",
                    color: "white",
                    border: "none",
                    padding: "2px 8px",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "0.75rem",
                  }}
                >
                  Hapus
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
