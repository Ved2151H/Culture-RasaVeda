import React, { useState } from "react";
import "./styles.css";

const languages = ["English", "Tamil", "Bengali", "Marathi", "Hindi"];

const recipes = [
  {
    name: {
      English: "Biryani",
      Tamil: "பிரியாணி",
      Hindi: "बिरयानी",
    },
    available: ["English", "Tamil", "Hindi"],
  },
  {
    name: {
      English: "Rasgulla",
      Bengali: "রসগোল্লা",
    },
    available: ["English", "Bengali"],
  },
  {
    name: {
      English: "Puran Poli",
      Marathi: "पुरणपोळी",
    },
    available: ["English", "Marathi"],
  },
];

export default function MultilingualRecipes() {
  const [selectedLang, setSelectedLang] = useState("English");

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        {/* Header */}
        <div className="header">
          <div>
            <h2>Multilingual Recipe Support</h2>
            <p className="sub">Localisation • Difficulty: Easy</p>
          </div>
          <span className="close">✕</span>
        </div>

        {/* Language Selector */}
        <div className="lang-selector">
          <span className="label">Language Selector</span>
          {languages.map((lang) => (
            <button
              key={lang}
              className={`lang-btn ${
                selectedLang === lang ? "active" : ""
              }`}
              onClick={() => setSelectedLang(lang)}
            >
              {lang}
            </button>
          ))}
        </div>

        {/* Description */}
        <p className="desc">
          Add a language selector so users can browse recipes in regional
          languages. UI adapts to selected language with fallback to English.
        </p>

        {/* Recipe Cards */}
        <div className="recipe-list">
          {recipes.map((recipe, i) => {
            const text =
              recipe.name[selectedLang] || recipe.name["English"];

            return (
              <div key={i} className="recipe-card">
                <h4>{text}</h4>

                <div className="badges">
                  {recipe.available.map((lang, idx) => (
                    <span key={idx} className="badge">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <button className="close-btn">Close</button>
      </div>
    </div>
  );
}