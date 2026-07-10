import React from 'react';
import { ALL_GENRES, GENRE_COLORS } from '../constants';

export default function SetupScreen({
  numPlayers,
  onChangeNumPlayers,
  genres,
  onToggleGenre,
  onBack,
  onStart,
}) {
  return (
    <div className="card fade-up" style={{ padding: "34px 36px", maxWidth: 530, width: "94%", zIndex: 1 }}>
      <h2 style={{ textAlign: "center", letterSpacing: "5px", fontSize: "19px", color: "#c0a0ff" }}>GAME SETUP</h2>
      <div className="divider" />

      {/* player count */}
      <div style={{ marginBottom: 24 }}>
        <p className="label" style={{ color: "rgba(200,180,255,.4)", marginBottom: 14, textAlign: "center" }}>Number of Players</p>
        <div style={{ display: "flex", alignItems: "center", gap: 20, justifyContent: "center" }}>
          <button className="numBtn" onClick={() => onChangeNumPlayers(Math.max(2, numPlayers - 1))}>−</button>
          <span
            style={{
              fontSize: "48px",
              fontWeight: 700,
              minWidth: 62,
              textAlign: "center",
              background: "linear-gradient(135deg,#c0a0ff,#fff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {numPlayers}
          </span>
          <button className="numBtn" onClick={() => onChangeNumPlayers(Math.min(12, numPlayers + 1))}>+</button>
        </div>
      </div>

      {/* genres */}
      <div style={{ marginBottom: 28 }}>
        <p className="label" style={{ color: "rgba(200,180,255,.4)", marginBottom: 14, textAlign: "center" }}>
          Word Genres &nbsp;<span style={{ color: "rgba(130,80,255,.6)", textTransform: "none", letterSpacing: 0 }}>— pick one or more</span>
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
          {ALL_GENRES.map((g) => {
            const on = genres.includes(g);
            const c = GENRE_COLORS[g];
            return (
              <button
                key={g}
                className={`chip ${on ? "on" : ""}`}
                style={on ? { background: `linear-gradient(135deg,${c.from},${c.to})`, borderColor: c.accent } : {}}
                onClick={() => onToggleGenre(g)}
              >
                {g}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button className="btn-ghost" onClick={onBack}>← Back</button>
        <button className="btn" style={{ flexGrow: 1 }} onClick={onStart}>Start Game →</button>
      </div>
    </div>
  );
}
