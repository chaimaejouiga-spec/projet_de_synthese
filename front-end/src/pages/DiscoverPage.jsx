import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DiscoverPage.css";

/* ─── DATA ─── */
const topLawyers = [
  { id: 1, initial: "ي", name: "يوسف البكالي",   field: "قانون الشغل",      followers: "3.8K", color: "linear-gradient(135deg,#0369a1,#0c4a6e)" },
  { id: 2, initial: "ف", name: "فاطمة الزهراء",  field: "مدونة الأسرة",     followers: "5.2K", color: "linear-gradient(135deg,#7c3aed,#5b21b6)" },
  { id: 3, initial: "ع", name: "عمر الحسيني",    field: "قانون الأعمال",    followers: "8.0K", color: "linear-gradient(135deg,#1a4731,#14532d)" },
  { id: 4, initial: "ن", name: "نجوى بنسالم",    field: "قانون العقار",     followers: "4.3K", color: "linear-gradient(135deg,#0f766e,#0d9488)" },
  { id: 5, initial: "ك", name: "كريم التازي",    field: "القانون الجنائي",  followers: "2.1K", color: "linear-gradient(135deg,#9d174d,#be185d)" },
  { id: 6, initial: "س", name: "سمية أوحمو",     field: "قانون المقاولات",  followers: "6.7K", color: "linear-gradient(135deg,#b45309,#d97706)" },
];
const FILTERS = ["الكل", "الأسرة", "الشغل", "الأعمال", "العقار", "الجنائي"];

export default function DiscoverPage() {
  const [search, setSearch] = useState("");
  const [active, setActive] = useState("الكل");
  const navigate = useNavigate();

  return (
    <div className="dp-page" dir="rtl">

      {/* ── Header ── */}
      <div className="dp-header">
        <h1 className="dp-title">اكتشف المحامين 🔍</h1>

        {/* Search */}
        <div className="dp-search-row">
          <div className="dp-search-icon">🔍</div>
          <input
            className="dp-search-input"
            placeholder="ابحث عن محام أو موضوع..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Filters */}
        <div className="dp-filters">
          {FILTERS.map(f => (
            <button
              key={f}
              className={`dp-pill ${active === f ? "active" : ""}`}
              onClick={() => f === "الكل" ? setActive("الكل") : navigate(`/field/${f}`)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* ── Top Lawyers ── */}
      <section className="dp-section">
        <div className="dp-section-header">
          <span className="dp-section-title">المحامون الأكثر متابعةً</span>
        </div>
        <div className="dp-lawyers-row">
          {topLawyers.map(l => (
            <div key={l.id} className="dp-lawyer-card" onClick={() => navigate("/lawyers")}>
              <div className="dp-lawyer-avatar" style={{ background: l.color }}>{l.initial}</div>
              <div className="dp-lawyer-name">{l.name}</div>
              <div className="dp-lawyer-field">{l.field}</div>
              <div className="dp-lawyer-followers">
                <span className="dp-followers-icon">👥</span>
                {l.followers}
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
