import React from 'react';

export default function HandoffScreen({
  round,
  numPlayers,
  currentPlayer,
  word,
  wordGenre,
  wordVisible,
  isImposter,
  isLastPlayer,
  onShowWord,
  onNext,
}) {
  return (
    <div className="card fade-up" style={{ padding: "38px 34px", maxWidth: 400, width: "91%", textAlign: "center", zIndex: 1 }}>
      {/* progress pill */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "5px 16px",
          borderRadius: 20,
          background: "rgba(130,80,255,.12)",
          border: "1px solid rgba(130,80,255,.28)",
          marginBottom: 24,
        }}
      >
        <span className="label" style={{ color: "rgba(160,120,255,.7)", fontSize: "9px" }}>ROUND {round}</span>
        <span style={{ color: "rgba(130,80,255,.4)", fontSize: "11px" }}>·</span>
        {/* dot indicators */}
        <div style={{ display: "flex", gap: 4 }}>
          {Array.from({ length: numPlayers }, (_, i) => (
            <div
              key={i}
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: i < currentPlayer ? "rgba(130,80,255,.8)"
                  : i === currentPlayer ? "#c0a0ff"
                  : "rgba(130,80,255,.2)",
                boxShadow: i === currentPlayer ? "0 0 6px rgba(190,140,255,.9)" : "none",
                transition: "all .3s",
              }}
            />
          ))}
        </div>
      </div>

      {/* avatar */}
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: "linear-gradient(135deg,#3a1a7a,#7030cc)",
          border: "1.5px solid rgba(160,100,255,.55)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 18px",
          fontSize: "32px",
          fontWeight: 700,
          boxShadow: "0 0 36px rgba(130,80,255,.45)",
        }}
      >
        {currentPlayer + 1}
      </div>

      <h2 style={{ fontSize: "24px", letterSpacing: "4px", color: "#c0a0ff", marginBottom: 4 }}>
        PLAYER {currentPlayer + 1}
      </h2>
      <div className="divider" />
      <p style={{ fontFamily: "'Raleway',sans-serif", fontSize: "13px", color: "rgba(200,180,255,.45)", marginBottom: 28, lineHeight: 1.75 }}>
        Hold the device privately.<br />Tap when you are ready.
      </p>

      {!wordVisible ? (
        <button className="btn" style={{ width: "100%", padding: "16px" }} onClick={onShowWord}>
          👁 &nbsp;Reveal My Word
        </button>
      ) : (
        <div className="flip-in">
          {/* ── word / imposter card ── */}
          <div
            style={{
              marginBottom: 22,
              padding: "24px 20px",
              borderRadius: 14,
              border: isImposter ? "1px solid rgba(255,55,55,.42)" : "1px solid rgba(70,255,170,.28)",
              background: isImposter ? "rgba(60,6,6,.6)" : "rgba(6,42,26,.6)",
            }}
          >
            {isImposter ? (
              <>
                <p className="label" style={{ color: "rgba(255,100,100,.65)", fontSize: "9px", marginBottom: 10 }}>
                  YOU ARE
                </p>
                <p
                  style={{
                    fontSize: "28px",
                    fontWeight: 900,
                    letterSpacing: "4px",
                    color: "#ff4444",
                    animation: "glitch 1.8s infinite",
                    marginBottom: 10,
                  }}
                >
                  THE IMPOSTER
                </p>
                <p
                  style={{
                    fontFamily: "'Raleway',sans-serif",
                    fontSize: "11px",
                    letterSpacing: "1.5px",
                    color: "rgba(255,180,100,.75)",
                    marginBottom: 10,
                    background: "rgba(255,120,30,.1)",
                    border: "1px solid rgba(255,140,50,.3)",
                    borderRadius: 8,
                    padding: "6px 14px",
                    display: "inline-block",
                  }}
                >
                  HINT · {wordGenre}
                </p>
                <p style={{ fontFamily: "'Raleway',sans-serif", fontSize: "12px", color: "rgba(255,120,120,.55)" }}>
                  Blend in. Don't get caught.
                </p>
              </>
            ) : (
              <>
                <p className="label" style={{ color: "rgba(70,255,170,.6)", fontSize: "9px", marginBottom: 10 }}>
                  THE WORD IS
                </p>
                <p
                  style={{
                    fontSize: "36px",
                    fontWeight: 900,
                    letterSpacing: "2px",
                    marginBottom: 10,
                    background: "linear-gradient(135deg,#70ffcc,#40ddff)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {word}
                </p>
                <p style={{ fontFamily: "'Raleway',sans-serif", fontSize: "12px", color: "rgba(70,210,180,.5)" }}>
                  Describe it. Don't say it.
                </p>
              </>
            )}
          </div>

          <button className="btn" style={{ width: "100%", padding: "15px" }} onClick={onNext}>
            {isLastPlayer ? "⚡ Reveal Imposter" : `Next → Player ${currentPlayer + 2}`}
          </button>
        </div>
      )}
    </div>
  );
}
