import React, { useState } from "react";
import api from "../../api";
import "./styles.css";

const statesData = [
  { name: "Maharashtra",   id: "MH", emoji: "🏙️", tagline: "Spiced & Coastal" },
  { name: "Punjab",        id: "PB", emoji: "🌾", tagline: "Rich & Hearty" },
  { name: "Gujarat",       id: "GJ", emoji: "🎨", tagline: "Sweet & Savoury" },
  { name: "Tamil Nadu",    id: "TN", emoji: "🌴", tagline: "Aromatic & Tangy" },
  { name: "Rajasthan",     id: "RJ", emoji: "🏜️", tagline: "Rustic & Bold" },
  { name: "Kerala",        id: "KL", emoji: "🥥", tagline: "Coconut & Spice" },
  { name: "West Bengal",   id: "WB", emoji: "🐟", tagline: "Mustard & Sweet" },
  { name: "Uttar Pradesh", id: "UP", emoji: "🕌", tagline: "Awadhi & Mughal" },
  { name: "Goa",           id: "GA", emoji: "🏖️", tagline: "Coastal & Tangy" },
  { name: "Kashmir",       id: "JK", emoji: "🏔️", tagline: "Fragrant & Slow" },
  { name: "Karnataka",     id: "KA", emoji: "🌿", tagline: "Temple & Coast" },
  { name: "Odisha",        id: "OR", emoji: "🛕", tagline: "Mild & Pure" },
];

const DIET_CLASS = { veg: "tag-veg", "non-veg": "tag-nonveg", vegan: "tag-vegan" };

const InteractiveFoodMap = () => {
  const [selectedState, setSelectedState] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);

  const handleStateClick = async (state) => {
    if (selectedState?.id === state.id) {
      closePanel();
      return;
    }

    setSelectedState(state);
    setPanelOpen(true);
    setRecipes([]);
    setLoading(true);

    try {
      const res = await api.get(`/recipes?region=${state.name}`);
      setRecipes(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const closePanel = () => {
    setPanelOpen(false);
    setTimeout(() => {
      setSelectedState(null);
      setRecipes([]);
    }, 300);
  };

  return (
    <div className="fm-page">
      {/* Header */}
      <div className="fm-header">
        <span className="fm-eyebrow">🗺️ Culinary Geography</span>
        <h1 className="fm-title">
          Interactive <span className="fm-accent">Food Map</span>
        </h1>
        <p className="fm-sub">
          Select a state to explore its signature dishes, regional flavours, and
          culinary traditions.
        </p>
      </div>

      {/* Layout */}
      <div className={`fm-layout ${panelOpen ? "panel-open" : ""}`}>

        {/* State Grid */}
        <div className="fm-grid-wrap">
          <p className="fm-grid-label">Select a Region</p>
          <div className="fm-state-grid">
            {statesData.map((state) => (
              <button
                key={state.id}
                className={`fm-state-btn ${selectedState?.id === state.id ? "active" : ""}`}
                onClick={() => handleStateClick(state)}
              >
                <span className="fm-state-emoji">{state.emoji}</span>
                <span className="fm-state-name">{state.name}</span>
                <span className="fm-state-tag">{state.tagline}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Side Panel */}
        <aside className={`fm-panel ${panelOpen ? "open" : ""}`}>
          {selectedState && (
            <>
              <div className="fm-panel-header">
                <div className="fm-panel-title-row">
                  <span className="fm-panel-emoji">{selectedState.emoji}</span>
                  <div>
                    <p className="fm-panel-eyebrow">Regional Cuisine</p>
                    <h2 className="fm-panel-title">{selectedState.name}</h2>
                  </div>
                </div>
                <button className="fm-panel-close" onClick={closePanel} aria-label="Close">✕</button>
              </div>

              <p className="fm-panel-tagline">{selectedState.tagline}</p>

              <div className="fm-panel-divider" />

              {loading ? (
                <div className="fm-panel-loading">
                  <div className="fm-spinner" />
                  <p>Fetching dishes…</p>
                </div>
              ) : recipes.length === 0 ? (
                <div className="fm-panel-empty">
                  <span>🫙</span>
                  <p>No recipes found for this region.</p>
                </div>
              ) : (
                <>
                  <p className="fm-panel-count">
                    <span>{recipes.length}</span> dish{recipes.length !== 1 ? "es" : ""} found
                  </p>
                  <div className="fm-dish-list">
                    {recipes.map((r) => (
                      <div key={r.id} className="fm-dish-card">
                        <div className="fm-dish-top">
                          <h4 className="fm-dish-name">{r.name}</h4>
                          {(r.diet || r.dietaryTag) && (
                            <span className={`fm-tag ${DIET_CLASS[(r.diet || r.dietaryTag)?.toLowerCase()] ?? "tag-default"}`}>
                              {r.diet || r.dietaryTag}
                            </span>
                          )}
                        </div>
                        {r.community && (
                          <p className="fm-dish-community">{r.community}</p>
                        )}
                        {r.description && (
                          <p className="fm-dish-desc">
                            {r.description.slice(0, 90)}{r.description.length > 90 ? "…" : ""}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </aside>
      </div>

      {/* Overlay for mobile */}
      {panelOpen && (
        <div className="fm-overlay" onClick={closePanel} />
      )}
    </div>
  );
};

export default InteractiveFoodMap;