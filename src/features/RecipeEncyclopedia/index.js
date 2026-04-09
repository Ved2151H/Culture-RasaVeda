import React, { useEffect, useState } from "react";
import api from "../../api";
import "./styles.css";

const ITEMS_PER_PAGE = 6;

const DIET_EMOJIS = {
  veg: "🥗",
  "non-veg": "🍗",
  vegan: "🌱",
  jain: "🪷",
};

const dietColor = (diet) => {
  const d = diet?.toLowerCase();
  if (d === "veg") return "tag-veg";
  if (d === "non-veg") return "tag-nonveg";
  if (d === "vegan") return "tag-vegan";
  return "tag-default";
};

const REGION_EMOJIS = {
  kashmir: "🏔️",
  rajasthan: "🏜️",
  kerala: "🌴",
  punjab: "🌾",
  gujarat: "🎨",
  bengal: "🐟",
  maharashtra: "🏙️",
  goa: "🏖️",
};

const getRegionEmoji = (region) =>
  REGION_EMOJIS[region?.toLowerCase()] ?? "📍";

const RecipeEncyclopedia = () => {
  const [recipes, setRecipes] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({
    region: "",
    community: "",
    language: "",
    diet: "",
  });
  const [view, setView] = useState("grid");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      const res = await api.get("/recipes");
      setRecipes(res.data);
      setFiltered(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let data = recipes;
    Object.keys(filters).forEach((key) => {
      if (filters[key]) {
        data = data.filter((r) =>
          r[key]?.toLowerCase().includes(filters[key].toLowerCase())
        );
      }
    });
    setFiltered(data);
    setPage(1);
  }, [filters, recipes]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const hasActiveFilters = Object.values(filters).some(Boolean);

  const clearFilters = () =>
    setFilters({ region: "", community: "", language: "", diet: "" });

  return (
    <div className="re-page">
      {/* ── Page Header ── */}
      <div className="re-header">
        <span className="re-eyebrow">🍛 Culinary Archive</span>
        <h1 className="re-title">
          Regional Recipe <span className="re-accent">Encyclopedia</span>
        </h1>
        <p className="re-sub">
          Explore India's living culinary heritage — filtered by region,
          community, language &amp; dietary traditions.
        </p>
      </div>

      {/* ── Filter Bar ── */}
      <div className="re-filter-bar">
        {["region", "community", "language", "diet"].map((f) => (
          <div className="re-filter-field" key={f}>
            <label className="re-filter-label">{f.charAt(0).toUpperCase() + f.slice(1)}</label>
            <input
              className="re-filter-input"
              placeholder={`Search ${f}…`}
              value={filters[f]}
              onChange={(e) => setFilters({ ...filters, [f]: e.target.value })}
            />
          </div>
        ))}
        {hasActiveFilters && (
          <button className="re-clear-btn" onClick={clearFilters}>
            ✕ Clear
          </button>
        )}
      </div>

      {/* ── Toolbar ── */}
      <div className="re-toolbar">
        <p className="re-count">
          <span>{filtered.length}</span> recipe{filtered.length !== 1 ? "s" : ""} found
        </p>
        <div className="re-view-toggle">
          <button
            className={`re-toggle-btn ${view === "grid" ? "active" : ""}`}
            onClick={() => setView("grid")}
            title="Grid view"
          >
            ⊞ Grid
          </button>
          <button
            className={`re-toggle-btn ${view === "list" ? "active" : ""}`}
            onClick={() => setView("list")}
            title="List view"
          >
            ☰ List
          </button>
        </div>
      </div>

      {/* ── Content ── */}
      {loading ? (
        <div className="re-loading">
          <div className="re-spinner" />
          <p>Loading recipes…</p>
        </div>
      ) : paginated.length === 0 ? (
        <div className="re-empty">
          <span className="re-empty-icon">🫙</span>
          <p className="re-empty-title">No recipes found</p>
          <p className="re-empty-sub">Try adjusting your filters to discover more.</p>
        </div>
      ) : (
        <div className={view === "grid" ? "re-grid" : "re-list"}>
          {paginated.map((r, idx) => (
            <div
              key={r.id}
              className={`re-card ${view === "list" ? "re-card-list" : ""}`}
              onClick={() => setSelected(r)}
            >
              {view === "grid" && (
                <div className="re-card-thumb">
                  <span className="re-card-emoji">{getRegionEmoji(r.region)}</span>
                </div>
              )}
              <div className="re-card-body">
                <p className="re-card-num">#{String(idx + 1 + (page - 1) * ITEMS_PER_PAGE).padStart(2, "0")}</p>
                <h3 className="re-card-title">{r.name}</h3>
                <p className="re-card-sub">
                  {getRegionEmoji(r.region)} {r.region}
                  {r.community ? ` · ${r.community}` : ""}
                </p>
                {r.description && (
                  <p className="re-card-desc">{r.description.slice(0, 80)}{r.description.length > 80 ? "…" : ""}</p>
                )}
                <div className="re-card-footer">
                  <span className={`re-tag ${dietColor(r.diet || r.dietaryTag)}`}>
                    {DIET_EMOJIS[(r.diet || r.dietaryTag)?.toLowerCase()] ?? "🍽️"}{" "}
                    {r.diet || r.dietaryTag}
                  </span>
                  <span className="re-card-cta">View recipe →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Pagination ── */}
      {!loading && totalPages > 1 && (
        <div className="re-pagination">
          <button
            className="re-page-btn"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            ← Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              className={`re-page-btn ${p === page ? "active" : ""}`}
              onClick={() => setPage(p)}
            >
              {p}
            </button>
          ))}
          <button
            className="re-page-btn"
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next →
          </button>
        </div>
      )}

      {/* ── Modal ── */}
      {selected && (
        <div className="re-modal-overlay" onClick={() => setSelected(null)}>
          <div className="re-modal" onClick={(e) => e.stopPropagation()}>
            <div className="re-modal-header">
              <span className="re-modal-emoji">{getRegionEmoji(selected.region)}</span>
              <div>
                <p className="re-modal-eyebrow">{selected.region}</p>
                <h2 className="re-modal-title">{selected.name}</h2>
              </div>
            </div>

            {selected.description && (
              <p className="re-modal-desc">{selected.description}</p>
            )}

            <div className="re-modal-meta">
              {selected.community && (
                <div className="re-meta-item">
                  <span className="re-meta-label">Community</span>
                  <span className="re-meta-val">{selected.community}</span>
                </div>
              )}
              {selected.language && (
                <div className="re-meta-item">
                  <span className="re-meta-label">Language</span>
                  <span className="re-meta-val">{selected.language}</span>
                </div>
              )}
              {(selected.diet || selected.dietaryTag) && (
                <div className="re-meta-item">
                  <span className="re-meta-label">Dietary</span>
                  <span className={`re-tag ${dietColor(selected.diet || selected.dietaryTag)}`}>
                    {selected.diet || selected.dietaryTag}
                  </span>
                </div>
              )}
              {selected.origin && (
                <div className="re-meta-item">
                  <span className="re-meta-label">Origin</span>
                  <span className="re-meta-val">{selected.origin}</span>
                </div>
              )}
            </div>

            {selected.ingredients?.length > 0 && (
              <div className="re-modal-ingredients">
                <h4 className="re-modal-section-title">Ingredients</h4>
                <ul className="re-ingredient-list">
                  {selected.ingredients.map((ing, i) => (
                    <li key={i}>{ing}</li>
                  ))}
                </ul>
              </div>
            )}

            <button className="re-modal-close" onClick={() => setSelected(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeEncyclopedia;