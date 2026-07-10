import React from 'react';

export default function VerdictScreen({
  round,
  revealDone,
  imposterIdx,
  word,
  onUnmask,
  onQuit,
  onNextRound,
}) {
  if (!revealDone) {
    return (
      <div className="fade-up" style={{ textAlign: "center", zIndex: 1, padding: "0 24px" }}>
        <p className="label" style={{ color: "rgba(255,100,100,.6)", marginBottom: 18, fontSize: "9px" }}>
          ROUND {round} · VERDICT
        </p>
        <div
          style={{
            width: 116,
            height: 116,
            borderRadius: "50%",
            background: "linear-gradient(135deg,#550000,#cc0000)",
            border: "2px solid rgba(255,60,60,.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 24px",
            fontSize: "48px",
            boxShadow: "0 0 70px rgba(255,30,30,.5)",
            animation: "pulseRed 2.2s infinite",
          }}
        >
          👁
        </div>
        <h2 style={{ fontSize: "28px", letterSpacing: "4px", color: "#ff6666", marginBottom: 10 }}>
          THE IMPOSTER
        </h2>
        <p style={{ fontFamily: "'Raleway',sans-serif", fontSize: "13px", color: "rgba(200,180,255,.42)", marginBottom: 34 }}>
          was hiding among you all along…
        </p>
        <button className="btn-red" style={{ padding: "16px 54px", fontSize: "14px" }} onClick={onUnmask}>
          ☠ &nbsp;Unmask
        </button>
      </div>
    );
  }

  return (
    <div className="card fade-in" style={{ padding: "40px 34px", maxWidth: 380, width: "91%", textAlign: "center", zIndex: 1 }}>
      <p className="label" style={{ color: "rgba(255,100,100,.65)", marginBottom: 18, fontSize: "9px" }}>
        THE IMPOSTER WAS
      </p>
      <div
        style={{
          width: 90,
          height: 90,
          borderRadius: "50%",
          background: "linear-gradient(135deg,#550000,#cc0000)",
          border: "2px solid rgba(255,60,60,.6)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 16px",
          fontSize: "34px",
          fontWeight: 700,
          boxShadow: "0 0 56px rgba(255,30,30,.55)",
        }}
      >
        {imposterIdx + 1}
      </div>
      <h2 style={{ fontSize: "42px", letterSpacing: "5px", color: "#ff4444", marginBottom: 4, animation: "glitch 2.5s infinite" }}>
        PLAYER {imposterIdx + 1}
      </h2>
      <div className="divider" />
      <p className="label" style={{ color: "rgba(200,180,255,.4)", fontSize: "9px", marginBottom: 6 }}>
        THE WORD WAS
      </p>
      <p
        style={{
          fontSize: "30px",
          fontWeight: 700,
          letterSpacing: "2px",
          marginBottom: 30,
          background: "linear-gradient(135deg,#70ffcc,#40ddff)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {word}
      </p>
      <div style={{ display: "flex", gap: 10 }}>
        <button className="btn-ghost" onClick={onQuit}>
          Quit
        </button>
        <button className="btn" style={{ flexGrow: 1 }} onClick={onNextRound}>
          Next Round →
        </button>
      </div>
    </div>
  );
}
