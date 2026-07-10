import React from 'react';
import { ALL_GENRES } from '../constants';

export default function TitleScreen({ onEnter }) {
  return (
    <div className="fade-up" style={{ textAlign: "center", zIndex: 1, padding: "0 24px" }}>
      <p className="label" style={{ color: "rgba(160,120,255,.6)", marginBottom: 12 }}>
        AN OFFLINE PARTY GAME
      </p>
      <h1
        style={{
          fontSize: "clamp(66px,14vw,110px)",
          fontWeight: 900,
          letterSpacing: "10px",
          lineHeight: 1,
          background: "linear-gradient(140deg,#b080ff 0%,#ffffff 45%,#7030ff 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        MUNDUS
      </h1>
      <div className="divider" />
      <p className="label" style={{ color: "rgba(200,180,255,.4)", marginBottom: 52 }}>
        FIND THE IMPOSTER AMONG YOU
      </p>
      <button
        className="btn"
        style={{ fontSize: "14px", padding: "16px 62px", animation: "pulse 2.5s infinite" }}
        onClick={onEnter}
      >
        Enter
      </button>
      {/* genre preview */}
      <div style={{ marginTop: 44, display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", maxWidth: 440 }}>
        {ALL_GENRES.map((g) => (
          <span
            key={g}
            style={{
              fontFamily: "'Raleway',sans-serif",
              fontSize: "11px",
              padding: "5px 12px",
              borderRadius: 20,
              border: "1px solid rgba(130,80,255,.2)",
              background: "rgba(20,10,48,.5)",
              color: "rgba(180,160,255,.45)",
            }}
          >
            {g}
          </span>
        ))}
      </div>
    </div>
  );
}
