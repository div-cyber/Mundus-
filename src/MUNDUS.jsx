import React, { useState } from "react";
import Stars from "./components/Stars";
import TitleScreen from "./components/TitleScreen";
import SetupScreen from "./components/SetupScreen";
import HandoffScreen from "./components/HandoffScreen";
import VerdictScreen from "./components/VerdictScreen";
import { WORD_BANK, pickRandom } from "./constants";

export default function MUNDUS() {
  const [screen,       setScreen]       = useState("title");
  const [numPlayers,   setNumPlayers]   = useState(4);
  const [genres,       setGenres]       = useState(["🎬 Movies & TV Shows", "🍔 Food & Drink"]);
  const [round,        setRound]        = useState(1);
  const [word,         setWord]         = useState("");
  const [wordGenre,    setWordGenre]    = useState("");
  const [imposterIdx,  setImposterIdx]  = useState(0);
  const [currentPlayer,setCurrentPlayer]= useState(0);
  const [wordVisible,  setWordVisible]  = useState(false);
  const [revealDone,   setRevealDone]   = useState(false);

  // ── game logic ──────────────────────────────────────────────────
  function initRound() {
    const genre = pickRandom(genres);
    setWordGenre(genre);
    setWord(pickRandom(WORD_BANK[genre]));
    setImposterIdx(Math.floor(Math.random() * numPlayers));
    setCurrentPlayer(0);
    setWordVisible(false);
    setRevealDone(false);
    setScreen("handoff");
  }

  const handleStart     = () => { setRound(1); initRound(); };
  const handleNextRound = () => { setRound(r => r+1); initRound(); };
  const handleShowWord  = () => setWordVisible(true);
  const handleNext      = () => {
    setWordVisible(false);
    const next = currentPlayer + 1;
    if (next >= numPlayers) setScreen("reveal");
    else { setCurrentPlayer(next); setScreen("handoff"); }
  };
  const toggleGenre = g =>
    setGenres(prev =>
      prev.includes(g)
        ? prev.length > 1 ? prev.filter(x => x!==g) : prev
        : [...prev, g]
    );

  const isLastPlayer = currentPlayer === numPlayers - 1;
  const isImposter   = currentPlayer === imposterIdx;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#04050e",
      fontFamily: "'Cinzel',Georgia,serif",
      color: "#e8e0ff",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <Stars />
      {/* ambient glow */}
      <div style={{
        position: "fixed",
        width: 700,
        height: 700,
        borderRadius: "50%",
        background: "radial-gradient(circle,rgba(70,25,160,.16) 0%,transparent 68%)",
        top: "50%",
        left: "50%",
        transform: "translate(-50%,-50%)",
        pointerEvents: "none",
        zIndex: 0
      }} />

      {screen === "title" && (
        <TitleScreen onEnter={() => setScreen("setup")} />
      )}

      {screen === "setup" && (
        <SetupScreen
          numPlayers={numPlayers}
          onChangeNumPlayers={setNumPlayers}
          genres={genres}
          onToggleGenre={toggleGenre}
          onBack={() => setScreen("title")}
          onStart={handleStart}
        />
      )}

      {screen === "handoff" && (
        <HandoffScreen
          round={round}
          numPlayers={numPlayers}
          currentPlayer={currentPlayer}
          word={word}
          wordGenre={wordGenre}
          wordVisible={wordVisible}
          isImposter={isImposter}
          isLastPlayer={isLastPlayer}
          onShowWord={handleShowWord}
          onNext={handleNext}
        />
      )}

      {screen === "reveal" && (
        <VerdictScreen
          round={round}
          revealDone={revealDone}
          imposterIdx={imposterIdx}
          word={word}
          onUnmask={() => setRevealDone(true)}
          onQuit={() => {
            setScreen("title");
            setRound(1);
          }}
          onNextRound={handleNextRound}
        />
      )}

      {/* watermark */}
      <p style={{
        position: "fixed",
        bottom: 12,
        left: "50%",
        transform: "translateX(-50%)",
        fontFamily: "'Raleway',sans-serif",
        fontSize: "9px",
        letterSpacing: "3px",
        color: "rgba(200,180,255,.15)",
        zIndex: 1,
        pointerEvents: "none",
        whiteSpace: "nowrap"
      }}>
        MUNDUS · FIND THE TRUTH
      </p>
    </div>
  );
}
