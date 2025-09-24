"use client";

import { useState } from "react";

type Surah = {
  id: number;
  name: string;
  ayahs: string[];
};

const quranData: Surah[] = [
  {
    id: 1,
    name: "Al-Fatiha",
    ayahs: [
      "In the name of Allah, the Entirely Merciful, the Especially Merciful.",
      "All praise is [due] to Allah, Lord of the worlds -",
      "The Entirely Merciful, the Especially Merciful,",
      "Sovereign of the Day of Recompense.",
      "It is You we worship and You we ask for help.",
      "Guide us to the straight path -",
      "The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray."
    ]
  },
  {
    id: 2,
    name: "Al-Baqarah",
    ayahs: [
      "Alif, Lam, Meem.",
      "This is the Book about which there is no doubt, a guidance for those conscious of Allah -",
      "Who believe in the unseen, establish prayer, and spend out of what We have provided for them."
    ]
  }
];

export default function QuranApp() {
  const [search, setSearch] = useState("");
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);

  const filteredSurahs = quranData.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f8fafc",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <section
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "white",
          padding: "25px",
          borderRadius: "12px",
          border: "4px solid #0d9488",
          boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            fontSize: "32px",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "20px",
            color: "#0d9488",
          }}
        >
          📖 Quran App
        </h1>

        {/* Search */}
        <input
          type="text"
          placeholder="Search Surah..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            border: "2px solid #0d9488",
            borderRadius: "8px",
          }}
        />

        {/* Surah List */}
        {!selectedSurah ? (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {filteredSurahs.map((surah) => (
              <li
                key={surah.id}
                style={{
                  marginBottom: "15px",
                  padding: "15px",
                  background: "#f0fdfa",
                  border: "1px solid #0d9488",
                  borderRadius: "8px",
                }}
              >
                <h2 style={{ margin: 0, color: "#0d9488" }}>{surah.name}</h2>
                <button
                  onClick={() => setSelectedSurah(surah)}
                  style={{
                    marginTop: "8px",
                    padding: "8px 14px",
                    background: "#0d9488",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  View Ayahs
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div>
            <h2 style={{ color: "#0d9488", marginBottom: "15px" }}>
              {selectedSurah.name}
            </h2>
            <ul style={{ paddingLeft: "20px" }}>
              {selectedSurah.ayahs.map((ayah, i) => (
                <li key={i} style={{ marginBottom: "8px", lineHeight: "1.6" }}>
                  {ayah}
                </li>
              ))}
            </ul>
            <button
              onClick={() => setSelectedSurah(null)}
              style={{
                marginTop: "20px",
                padding: "8px 14px",
                background: "#0d9488",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              🔙 Back to Surahs
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
