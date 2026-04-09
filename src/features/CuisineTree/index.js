import React, { useState } from "react";
import "./styles.css";

const data = {
  name: "Indian Cuisine",
  emoji: "🇮🇳",
  desc: "One of the world's oldest and most diverse culinary traditions, shaped by geography, religion, and trade.",
  dishes: ["Biryani", "Dal Tadka", "Khichdi"],
  children: [
    {
      name: "North Indian",
      emoji: "🏔️",
      desc: "Bold, rich flavours defined by tandoor cooking, dairy, and aromatic spices from the Indo-Gangetic plains.",
      dishes: ["Butter Chicken", "Roti", "Shahi Paneer"],
      children: [
        {
          name: "Punjabi",
          emoji: "🌾",
          desc: "Hearty, dairy-rich cuisine from the land of five rivers — famous for its robust dhabas and rustic flavours.",
          dishes: ["Sarson da Saag", "Makki di Roti", "Lassi"],
        },
        {
          name: "Rajasthani",
          emoji: "🏜️",
          desc: "Desert cuisine built for preservation — spicy, dried, and intensely flavoured to suit an arid climate.",
          dishes: ["Dal Baati Churma", "Laal Maas", "Ghevar"],
        },
        {
          name: "Awadhi",
          emoji: "🕌",
          desc: "Refined Mughal court cuisine from Lucknow, celebrated for dum cooking and delicate spicing.",
          dishes: ["Galouti Kebab", "Nihari", "Sheermal"],
        },
      ],
    },
    {
      name: "South Indian",
      emoji: "🌴",
      desc: "Light, rice-based, and coconut-forward cuisines from the Deccan Plateau and tropical coastlines.",
      dishes: ["Dosa", "Sambar", "Rasam"],
      children: [
        {
          name: "Tamil",
          emoji: "🛕",
          desc: "Ancient Dravidian cuisine with a balance of six tastes — known for its temple prasad and Chettinad spice.",
          dishes: ["Chettinad Curry", "Pongal", "Idli"],
        },
        {
          name: "Kerala",
          emoji: "🥥",
          desc: "Coconut and curry-leaf forward cuisine from India's spice coast, with strong seafood traditions.",
          dishes: ["Fish Moilee", "Appam", "Puttu"],
        },
        {
          name: "Andhra",
          emoji: "🌶️",
          desc: "One of India's spiciest cuisines — fiery curries and rice dishes from the Krishna-Godavari delta.",
          dishes: ["Pesarattu", "Gongura Mutton", "Hyderabadi Biryani"],
        },
      ],
    },
    {
      name: "West Indian",
      emoji: "🏖️",
      desc: "A vivid contrast of Goa's coastal Portuguese flavours, Gujarat's sweet vegetarian tradition, and Maharashtrian spice.",
      dishes: ["Vada Pav", "Dhokla", "Vindaloo"],
      children: [
        {
          name: "Gujarati",
          emoji: "🎨",
          desc: "Predominantly vegetarian, with a signature sweet-salty balance and a love of fermented snacks.",
          dishes: ["Thepla", "Undhiyu", "Fafda"],
        },
        {
          name: "Goan",
          emoji: "⚓",
          desc: "A unique fusion of Konkan and Portuguese traditions — tangy, coconut-rich, and seafood-heavy.",
          dishes: ["Fish Curry Rice", "Sorpotel", "Bebinca"],
        },
      ],
    },
    {
      name: "East Indian",
      emoji: "🐟",
      desc: "Mustard-oil based, fish-forward cuisines from the Bay of Bengal coast with a love of sweets.",
      dishes: ["Macher Jhol", "Rasgulla", "Litti Chokha"],
      children: [
        {
          name: "Bengali",
          emoji: "🌊",
          desc: "Subtle, fish-centric cuisine known for its mustard paste, panch phoron spice blend, and celebrated sweets.",
          dishes: ["Shorshe Ilish", "Kosha Mangsho", "Sandesh"],
        },
        {
          name: "Odia",
          emoji: "🛕",
          desc: "Temple cuisine at its core — mild, pure flavours from the kitchens of Jagannath Puri.",
          dishes: ["Dalma", "Pakhala Bhata", "Chhena Poda"],
        },
      ],
    },
  ],
};

/* ── Recursive Tree Node ── */
const TreeNode = ({ node, depth = 0, onSelect, selectedName }) => {
  const [expanded, setExpanded] = useState(depth < 2);
  const hasChildren = node.children?.length > 0;
  const isActive = selectedName === node.name;

  return (
    <div className="ct-node" data-depth={depth}>
      <div className="ct-node-inner">
        {/* Connector line for non-root nodes */}
        {depth > 0 && <div className="ct-connector" />}

        <button
          className={`ct-box ${isActive ? "active" : ""} ${hasChildren ? "has-children" : "leaf"}`}
          onClick={() => {
            onSelect(node);
            if (hasChildren) setExpanded((e) => !e);
          }}
        >
          <span className="ct-box-emoji">{node.emoji ?? "🍽️"}</span>
          <span className="ct-box-name">{node.name}</span>
          {hasChildren && (
            <span className="ct-box-toggle">{expanded ? "−" : "+"}</span>
          )}
        </button>
      </div>

      {hasChildren && expanded && (
        <div className="ct-children">
          {node.children.map((child, i) => (
            <TreeNode
              key={i}
              node={child}
              depth={depth + 1}
              onSelect={onSelect}
              selectedName={selectedName}
            />
          ))}
        </div>
      )}
    </div>
  );
};

/* ── Main Component ── */
const CuisineFamilyTree = () => {
  const [selected, setSelected] = useState(null);

  return (
    <div className="ct-page">
      {/* Header */}
      <div className="ct-header">
        <span className="ct-eyebrow">🌳 Culinary Taxonomy</span>
        <h1 className="ct-title">
          Cuisine <span className="ct-accent">Family Tree</span>
        </h1>
        <p className="ct-sub">
          Explore how India's culinary traditions branch across regions,
          communities, and centuries of cultural exchange.
        </p>
      </div>

      {/* Body */}
      <div className={`ct-body ${selected ? "panel-open" : ""}`}>

        {/* Tree */}
        <div className="ct-tree-wrap">
          <p className="ct-tree-hint">Click any node to explore · (+/−) to expand branches</p>
          <div className="ct-tree">
            <TreeNode
              node={data}
              depth={0}
              onSelect={setSelected}
              selectedName={selected?.name}
            />
          </div>
        </div>

        {/* Detail Panel */}
        <aside className={`ct-panel ${selected ? "open" : ""}`}>
          {selected && (
            <>
              <div className="ct-panel-top">
                <span className="ct-panel-emoji">{selected.emoji ?? "🍽️"}</span>
                <div>
                  <p className="ct-panel-eyebrow">Culinary Region</p>
                  <h2 className="ct-panel-title">{selected.name}</h2>
                </div>
                <button className="ct-panel-close" onClick={() => setSelected(null)}>✕</button>
              </div>

              <div className="ct-panel-divider" />

              <p className="ct-panel-desc">{selected.desc}</p>

              <div className="ct-panel-section">
                <p className="ct-section-label">Signature Dishes</p>
                <ul className="ct-dishes">
                  {selected.dishes?.map((d, i) => (
                    <li key={i}>
                      <span className="ct-dish-bullet">✦</span> {d}
                    </li>
                  ))}
                </ul>
              </div>

              {selected.children?.length > 0 && (
                <div className="ct-panel-section">
                  <p className="ct-section-label">Sub-regions</p>
                  <div className="ct-subnodes">
                    {selected.children.map((c, i) => (
                      <button
                        key={i}
                        className="ct-subnode-btn"
                        onClick={() => setSelected(c)}
                      >
                        <span>{c.emoji}</span> {c.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </aside>
      </div>

      {/* Mobile overlay */}
      {selected && <div className="ct-overlay" onClick={() => setSelected(null)} />}
    </div>
  );
};

export default CuisineFamilyTree;