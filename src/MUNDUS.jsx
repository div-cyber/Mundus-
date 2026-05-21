import { useState, useRef } from "react";

// ═══════════════════════════════════════════════════════════════════
// MUNDUS · DATASET  (6 genres × 50 words)
// To add/edit words: find the genre below and update the array.
// ═══════════════════════════════════════════════════════════════════
const WORD_BANK = {
  "🎬 Movies & TV Shows": [
    "Cartoon","Cinema","Popcorn","Remote","Netflix","Hero","Villain","Trailer","Episode","Comedy",
    "Horror","Anime","Drama","Action","Scene","Dialogue","Ticket","Screen","Camera","Director",
    "Actor","Actress","Subtitle","Binge","Advertisement","Channel","Doraemon","Shinchan","Naruto","Pikachu",
    "Pokémon","Tom & Jerry","Avengers","Batman","Superman","Barbie","Frozen","Titanic","Wednesday","Minions",
    "SpongeBob","Harry Potter","Spider-Man","Kung Fu Panda","TV Show","Web Series","Marvel","Disney",
    "Cartoon Network","Opening Song",
  ],
  "🏫 School & College": [
    "Homework","Exam","Tiffin","Backpack","Bench","Attendance","Chalk","Whiteboard","Marker","Teacher",
    "Principal","Punishment","Library","Hostel","Assembly","Notebook","Calculator","Project","Uniform","ID Card",
    "Classroom","Monitor","Lab","Practical","Lunch Break","Bell","Bus","Pencil","Eraser","Sharpener",
    "Compass Box","Ruler","Map","Globe","Computer Lab","Friend Circle","Last Bench","Group Study","Viva","Result",
    "Holiday","Sports Day","Annual Function","Dance Practice","Debate","Science Fair","Tuition","Cheat Sheet",
    "Roll Number","Report Card",
  ],
  "🍔 Food & Drink": [
    "Pizza","Burger","Momos","Chowmein","Tea","Coffee","Coke","Ice Cream","Chocolate","Donut",
    "Popcorn","Sandwich","Cake","Fries","Noodles","Lemonade","Biryani","Pasta","Soup","Biscuit",
    "Chips","Candy","Milkshake","Juice","Watermelon","Apple","Mango","Orange","Banana","Rice",
    "Dal","Pickle","Paneer","Omelette","Bread","Butter","Jam","Lollipop","Cupcake","Hotdog",
    "Sausage","Fried Rice","Ketchup","Mayonnaise","Corn","Tea Stall","Street Food","Birthday Cake",
    "Energy Drink","Cotton Candy",
  ],
  "🐶 Animals & Birds": [
    "Dog","Cat","Puppy","Kitten","Tiger","Lion","Panda","Rabbit","Monkey","Elephant",
    "Horse","Parrot","Crow","Owl","Peacock","Penguin","Dolphin","Fish","Goat","Cow",
    "Buffalo","Camel","Deer","Bear","Fox","Wolf","Squirrel","Mouse","Hamster","Turtle",
    "Crocodile","Snake","Eagle","Sparrow","Pigeon","Hen","Rooster","Duck","Swan","Bee",
    "Butterfly","Ant","Spider","Whale","Octopus","Frog","Koala","Zebra","Giraffe","Kangaroo",
  ],
  "🔬 Science & Technology": [
    "Robot","Rocket","Gravity","Atom","Battery","Charger","WiFi","Bluetooth","Keyboard","Mouse",
    "Monitor","Laptop","Mobile","Headphones","Camera","Drone","AI","Internet","Satellite","Solar Panel",
    "Magnet","Electricity","Microscope","Telescope","Virus","DNA","Oxygen","Experiment","Formula","Computer",
    "Tablet","Smartwatch","Speaker","Pendrive","Printer","Scanner","Coding","Password","QR Code","YouTube",
    "Google","Calculator","Gaming Console","VR Headset","Touchscreen","Emoji","Notification","Search Engine",
    "Meme","Space Shuttle",
  ],
  "🌿 Nature": [
    "Rain","Rainbow","River","Mountain","Waterfall","Cloud","Thunder","Snow","Jungle","Desert",
    "Moon","Sunset","Sunrise","Ocean","Volcano","Tree","Flower","Leaf","Grass","Breeze",
    "Storm","Island","Beach","Cave","Forest","Earthquake","Sky","Star","Sun","Planet",
    "Lake","Pond","Fire","Wind","Ice","Mud","Stone","Sand","Coconut Tree","Bamboo",
    "Rose","Lotus","Mushroom","Campfire","Hiking","Tent","Picnic","Monsoon","Hurricane","Greenery",
  ],
};

// ─── derived ──────────────────────────────────────────────────────
const ALL_GENRES = Object.keys(WORD_BANK);
const GENRE_COLORS = {
  "🎬 Movies & TV Shows":  { from:"#3a1060", to:"#8030cc", accent:"rgba(180,80,255,.5)"  },
  "🏫 School & College":   { from:"#0d3060", to:"#1a70cc", accent:"rgba(60,140,255,.5)"  },
  "🍔 Food & Drink":       { from:"#602010", to:"#cc5010", accent:"rgba(255,130,50,.5)"  },
  "🐶 Animals & Birds":    { from:"#0d4020", to:"#1a9940", accent:"rgba(60,210,100,.5)"  },
  "🔬 Science & Technology":{ from:"#103050", to:"#1060a0", accent:"rgba(60,180,255,.5)" },
  "🌿 Nature":             { from:"#0d3818", to:"#1a7030", accent:"rgba(60,200,100,.5)"  },
};

function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

// ─── Starfield ────────────────────────────────────────────────────
function Stars() {
  const stars = useRef(
    Array.from({ length: 150 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      r: Math.random() * 1.8 + 0.3,
      o: Math.random() * 0.55 + 0.15,
      d: (Math.random() * 5 + 2).toFixed(1),
      delay: (Math.random() * 6).toFixed(1),
    }))
  );
  return (
    <svg style={{ position:"fixed",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:0 }}>
      {stars.current.map((s,i)=>(
        <circle key={i} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="white"
          style={{ opacity:s.o, animation:`twinkle ${s.d}s ease-in-out infinite alternate`, animationDelay:`${s.delay}s` }}/>
      ))}
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════
export default function MUNDUS() {
  const [screen,       setScreen]       = useState("title");
  const [numPlayers,   setNumPlayers]   = useState(4);
  const [genres,       setGenres]       = useState(["🎬 Movies & TV Shows","🍔 Food & Drink"]);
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

  // ── CSS ─────────────────────────────────────────────────────────
  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Raleway:wght@300;400;500;600&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;}
    @keyframes twinkle { from{opacity:.1} to{opacity:.95} }
    @keyframes fadeUp  { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
    @keyframes flipIn  { from{transform:rotateX(-90deg) scale(.8);opacity:0} to{transform:rotateX(0) scale(1);opacity:1} }
    @keyframes pulse   { 0%,100%{box-shadow:0 0 0 0 rgba(130,80,255,.55)} 50%{box-shadow:0 0 0 22px rgba(130,80,255,0)} }
    @keyframes pulseRed{ 0%,100%{box-shadow:0 0 0 0 rgba(220,30,30,.55)} 50%{box-shadow:0 0 0 22px rgba(220,30,30,0)} }
    @keyframes glitch  {
      0%,100%{text-shadow:2px 0 #f00,-2px 0 #0ff,0 0 10px #f00}
      25%{text-shadow:-3px 0 #f0f,3px 0 #0f0,0 0 14px #f0f}
      50%{text-shadow:3px 0 #0ff,-3px 0 #f00,0 0 10px #0ff}
      75%{text-shadow:-2px 0 #0f0,2px 0 #f0f,0 0 14px #0f0}
    }
    .fade-up  { animation:fadeUp  .5s ease both; }
    .fade-in  { animation:fadeIn  .4s ease both; }
    .flip-in  { animation:flipIn  .45s cubic-bezier(.25,.46,.45,.94) both; }

    .btn {
      background:linear-gradient(135deg,#3a1a7a,#6a20cc);
      border:1px solid rgba(160,100,255,.45); color:#e8e0ff;
      padding:14px 36px; font-family:'Cinzel',serif; font-size:13px;
      letter-spacing:2.5px; text-transform:uppercase; border-radius:8px;
      cursor:pointer; transition:all .2s;
    }
    .btn:hover{background:linear-gradient(135deg,#5020a0,#9040ee);transform:translateY(-2px);box-shadow:0 10px 34px rgba(120,60,255,.55);}
    .btn:active{transform:translateY(0);}

    .btn-red {
      background:linear-gradient(135deg,#6a0000,#cc1111);
      border:1px solid rgba(255,60,60,.45); color:#ffe0e0;
      padding:14px 36px; font-family:'Cinzel',serif; font-size:13px;
      letter-spacing:2.5px; text-transform:uppercase; border-radius:8px;
      cursor:pointer; transition:all .2s;
    }
    .btn-red:hover{background:linear-gradient(135deg,#990000,#ee2222);transform:translateY(-2px);box-shadow:0 10px 34px rgba(200,30,30,.55);}

    .btn-ghost {
      background:transparent; border:1px solid rgba(200,180,255,.28); color:rgba(200,180,255,.6);
      padding:14px 26px; font-family:'Cinzel',serif; font-size:12px;
      letter-spacing:2px; text-transform:uppercase; border-radius:8px;
      cursor:pointer; transition:all .2s;
    }
    .btn-ghost:hover{border-color:rgba(200,180,255,.7);color:#e8e0ff;}

    .card {
      background:rgba(10,5,28,.9); border:1px solid rgba(130,80,255,.2);
      border-radius:20px; backdrop-filter:blur(18px);
      box-shadow:0 28px 90px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.06);
    }
    .numBtn {
      width:46px; height:46px; border-radius:50%;
      border:1px solid rgba(130,80,255,.4); background:rgba(30,15,60,.65);
      color:#e8e0ff; font-size:22px; cursor:pointer; transition:all .15s;
      display:flex; align-items:center; justify-content:center; font-family:'Cinzel',serif;
    }
    .numBtn:hover{background:rgba(100,40,200,.5);}
    .chip {
      padding:9px 15px; border-radius:24px; cursor:pointer;
      font-family:'Raleway',sans-serif; font-size:12px; letter-spacing:.8px;
      transition:all .2s; border:1px solid rgba(130,80,255,.25);
      background:rgba(20,10,48,.65); color:rgba(190,170,255,.5);
      display:flex; align-items:center; gap:5px; white-space:nowrap;
    }
    .chip.on {
      border-color:rgba(160,100,255,.8); color:#e8e0ff;
      box-shadow:0 0 16px rgba(130,80,255,.35);
    }
    .divider{ width:54px; height:1px; background:linear-gradient(90deg,transparent,rgba(130,80,255,.65),transparent); margin:13px auto; }
    .label { font-family:'Raleway',sans-serif; font-size:10px; letter-spacing:2.8px; text-transform:uppercase; }
  `;

  // ── render ──────────────────────────────────────────────────────
  return (
    <div style={{
      minHeight:"100vh", background:"#04050e", fontFamily:"'Cinzel',Georgia,serif",
      color:"#e8e0ff", position:"relative", overflow:"hidden",
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
    }}>
      <style>{css}</style>
      <Stars/>
      {/* ambient glow */}
      <div style={{ position:"fixed", width:700, height:700, borderRadius:"50%",
        background:"radial-gradient(circle,rgba(70,25,160,.16) 0%,transparent 68%)",
        top:"50%", left:"50%", transform:"translate(-50%,-50%)", pointerEvents:"none", zIndex:0 }}/>

      {/* ══ TITLE ══════════════════════════════════════════════════ */}
      {screen==="title" && (
        <div className="fade-up" style={{ textAlign:"center", zIndex:1, padding:"0 24px" }}>
          <p className="label" style={{ color:"rgba(160,120,255,.6)", marginBottom:12 }}>
            AN OFFLINE PARTY GAME
          </p>
          <h1 style={{
            fontSize:"clamp(66px,14vw,110px)", fontWeight:900, letterSpacing:"10px", lineHeight:1,
            background:"linear-gradient(140deg,#b080ff 0%,#ffffff 45%,#7030ff 100%)",
            WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
          }}>MUNDUS</h1>
          <div className="divider"/>
          <p className="label" style={{ color:"rgba(200,180,255,.4)", marginBottom:52 }}>
            FIND THE IMPOSTER AMONG YOU
          </p>
          <button className="btn" style={{ fontSize:"14px", padding:"16px 62px", animation:"pulse 2.5s infinite" }}
            onClick={()=>setScreen("setup")}>
            Enter
          </button>
          {/* genre preview */}
          <div style={{ marginTop:44, display:"flex", flexWrap:"wrap", gap:8, justifyContent:"center", maxWidth:440 }}>
            {ALL_GENRES.map(g=>(
              <span key={g} style={{
                fontFamily:"'Raleway',sans-serif", fontSize:"11px", padding:"5px 12px",
                borderRadius:20, border:"1px solid rgba(130,80,255,.2)",
                background:"rgba(20,10,48,.5)", color:"rgba(180,160,255,.45)",
              }}>{g}</span>
            ))}
          </div>
        </div>
      )}

      {/* ══ SETUP ══════════════════════════════════════════════════ */}
      {screen==="setup" && (
        <div className="card fade-up" style={{ padding:"34px 36px", maxWidth:530, width:"94%", zIndex:1 }}>
          <h2 style={{ textAlign:"center", letterSpacing:"5px", fontSize:"19px", color:"#c0a0ff" }}>GAME SETUP</h2>
          <div className="divider"/>

          {/* player count */}
          <div style={{ marginBottom:24 }}>
            <p className="label" style={{ color:"rgba(200,180,255,.4)", marginBottom:14 }}>Number of Players</p>
            <div style={{ display:"flex", alignItems:"center", gap:20, justifyContent:"center" }}>
              <button className="numBtn" onClick={()=>setNumPlayers(p=>Math.max(2,p-1))}>−</button>
              <span style={{ fontSize:"48px", fontWeight:700, minWidth:62, textAlign:"center",
                background:"linear-gradient(135deg,#c0a0ff,#fff)",
                WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
                {numPlayers}
              </span>
              <button className="numBtn" onClick={()=>setNumPlayers(p=>Math.min(12,p+1))}>+</button>
            </div>
          </div>

          {/* genres */}
          <div style={{ marginBottom:28 }}>
            <p className="label" style={{ color:"rgba(200,180,255,.4)", marginBottom:14 }}>
              Word Genres &nbsp;<span style={{ color:"rgba(130,80,255,.6)", textTransform:"none", letterSpacing:0 }}>— pick one or more</span>
            </p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8, justifyContent:"center" }}>
              {ALL_GENRES.map(g=>{
                const on = genres.includes(g);
                const c  = GENRE_COLORS[g];
                return (
                  <button key={g} className={`chip ${on?"on":""}`}
                    style={ on ? { background:`linear-gradient(135deg,${c.from},${c.to})`, borderColor:c.accent } : {} }
                    onClick={()=>toggleGenre(g)}>
                    {g}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ display:"flex", gap:10 }}>
            <button className="btn-ghost" onClick={()=>setScreen("title")}>← Back</button>
            <button className="btn" style={{ flexGrow:1 }} onClick={handleStart}>Start Game →</button>
          </div>
        </div>
      )}

      {/* ══ HAND-OFF ═══════════════════════════════════════════════ */}
      {screen==="handoff" && (
        <div className="card fade-up" style={{ padding:"38px 34px", maxWidth:400, width:"91%", textAlign:"center", zIndex:1 }}>
          {/* progress pill */}
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"5px 16px",
            borderRadius:20, background:"rgba(130,80,255,.12)", border:"1px solid rgba(130,80,255,.28)",
            marginBottom:24 }}>
            <span className="label" style={{ color:"rgba(160,120,255,.7)", fontSize:"9px" }}>ROUND {round}</span>
            <span style={{ color:"rgba(130,80,255,.4)", fontSize:"11px" }}>·</span>
            {/* dot indicators */}
            <div style={{ display:"flex", gap:4 }}>
              {Array.from({length:numPlayers},(_,i)=>(
                <div key={i} style={{
                  width:7, height:7, borderRadius:"50%",
                  background: i<currentPlayer ? "rgba(130,80,255,.8)"
                    : i===currentPlayer ? "#c0a0ff"
                    : "rgba(130,80,255,.2)",
                  boxShadow: i===currentPlayer ? "0 0 6px rgba(190,140,255,.9)" : "none",
                  transition:"all .3s",
                }}/>
              ))}
            </div>
          </div>

          {/* avatar */}
          <div style={{ width:80, height:80, borderRadius:"50%",
            background:"linear-gradient(135deg,#3a1a7a,#7030cc)",
            border:"1.5px solid rgba(160,100,255,.55)",
            display:"flex", alignItems:"center", justifyContent:"center",
            margin:"0 auto 18px", fontSize:"32px", fontWeight:700,
            boxShadow:"0 0 36px rgba(130,80,255,.45)" }}>
            {currentPlayer+1}
          </div>

          <h2 style={{ fontSize:"24px", letterSpacing:"4px", color:"#c0a0ff", marginBottom:4 }}>
            PLAYER {currentPlayer+1}
          </h2>
          <div className="divider"/>
          <p style={{ fontFamily:"'Raleway',sans-serif", fontSize:"13px", color:"rgba(200,180,255,.45)", marginBottom:28, lineHeight:1.75 }}>
            Hold the device privately.<br/>Tap when you are ready.
          </p>

          {!wordVisible ? (
            <button className="btn" style={{ width:"100%", padding:"16px" }} onClick={handleShowWord}>
              👁 &nbsp;Reveal My Word
            </button>
          ) : (
            <div className="flip-in">
              {/* ── word / imposter card ── */}
              <div style={{
                marginBottom:22, padding:"24px 20px", borderRadius:14,
                border: isImposter ? "1px solid rgba(255,55,55,.42)" : "1px solid rgba(70,255,170,.28)",
                background: isImposter ? "rgba(60,6,6,.6)" : "rgba(6,42,26,.6)",
              }}>
                {isImposter ? (
                  <>
                    <p className="label" style={{ color:"rgba(255,100,100,.65)", fontSize:"9px", marginBottom:10 }}>
                      YOU ARE
                    </p>
                    <p style={{ fontSize:"28px", fontWeight:900, letterSpacing:"4px", color:"#ff4444",
                      animation:"glitch 1.8s infinite", marginBottom:10 }}>
                      THE IMPOSTER
                    </p>
                    <p style={{ fontFamily:"'Raleway',sans-serif", fontSize:"11px", letterSpacing:"1.5px",
                      color:"rgba(255,180,100,.75)", marginBottom:10,
                      background:"rgba(255,120,30,.1)", border:"1px solid rgba(255,140,50,.3)",
                      borderRadius:8, padding:"6px 14px", display:"inline-block" }}>
                      HINT · {wordGenre}
                    </p>
                    <p style={{ fontFamily:"'Raleway',sans-serif", fontSize:"12px", color:"rgba(255,120,120,.55)" }}>
                      Blend in. Don't get caught.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="label" style={{ color:"rgba(70,255,170,.6)", fontSize:"9px", marginBottom:10 }}>
                      THE WORD IS
                    </p>
                    <p style={{ fontSize:"36px", fontWeight:900, letterSpacing:"2px", marginBottom:10,
                      background:"linear-gradient(135deg,#70ffcc,#40ddff)",
                      WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
                      {word}
                    </p>
                    <p style={{ fontFamily:"'Raleway',sans-serif", fontSize:"12px", color:"rgba(70,210,180,.5)" }}>
                      Describe it. Don't say it.
                    </p>
                  </>
                )}
              </div>

              <button className="btn" style={{ width:"100%", padding:"15px" }} onClick={handleNext}>
                {isLastPlayer ? "⚡ Reveal Imposter" : `Next → Player ${currentPlayer+2}`}
              </button>
            </div>
          )}
        </div>
      )}

      {/* ══ REVEAL — suspense ══════════════════════════════════════ */}
      {screen==="reveal" && !revealDone && (
        <div className="fade-up" style={{ textAlign:"center", zIndex:1, padding:"0 24px" }}>
          <p className="label" style={{ color:"rgba(255,100,100,.6)", marginBottom:18, fontSize:"9px" }}>
            ROUND {round} · VERDICT
          </p>
          <div style={{ width:116, height:116, borderRadius:"50%",
            background:"linear-gradient(135deg,#550000,#cc0000)",
            border:"2px solid rgba(255,60,60,.55)",
            display:"flex", alignItems:"center", justifyContent:"center",
            margin:"0 auto 24px", fontSize:"48px",
            boxShadow:"0 0 70px rgba(255,30,30,.5)", animation:"pulseRed 2.2s infinite" }}>
            👁
          </div>
          <h2 style={{ fontSize:"28px", letterSpacing:"4px", color:"#ff6666", marginBottom:10 }}>
            THE IMPOSTER
          </h2>
          <p style={{ fontFamily:"'Raleway',sans-serif", fontSize:"13px", color:"rgba(200,180,255,.42)", marginBottom:34 }}>
            was hiding among you all along…
          </p>
          <button className="btn-red" style={{ padding:"16px 54px", fontSize:"14px" }}
            onClick={()=>setRevealDone(true)}>
            ☠ &nbsp;Unmask
          </button>
        </div>
      )}

      {/* ══ REVEAL — result ════════════════════════════════════════ */}
      {screen==="reveal" && revealDone && (
        <div className="card fade-in" style={{ padding:"40px 34px", maxWidth:380, width:"91%", textAlign:"center", zIndex:1 }}>
          <p className="label" style={{ color:"rgba(255,100,100,.65)", marginBottom:18, fontSize:"9px" }}>
            THE IMPOSTER WAS
          </p>
          <div style={{ width:90, height:90, borderRadius:"50%",
            background:"linear-gradient(135deg,#550000,#cc0000)",
            border:"2px solid rgba(255,60,60,.6)",
            display:"flex", alignItems:"center", justifyContent:"center",
            margin:"0 auto 16px", fontSize:"34px", fontWeight:700,
            boxShadow:"0 0 56px rgba(255,30,30,.55)" }}>
            {imposterIdx+1}
          </div>
          <h2 style={{ fontSize:"42px", letterSpacing:"5px", color:"#ff4444", marginBottom:4, animation:"glitch 2.5s infinite" }}>
            PLAYER {imposterIdx+1}
          </h2>
          <div className="divider"/>
          <p className="label" style={{ color:"rgba(200,180,255,.4)", fontSize:"9px", marginBottom:6 }}>
            THE WORD WAS
          </p>
          <p style={{ fontSize:"30px", fontWeight:700, letterSpacing:"2px", marginBottom:30,
            background:"linear-gradient(135deg,#70ffcc,#40ddff)",
            WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
            {word}
          </p>
          <div style={{ display:"flex", gap:10 }}>
            <button className="btn-ghost" onClick={()=>{ setScreen("title"); setRound(1); }}>
              Quit
            </button>
            <button className="btn" style={{ flexGrow:1 }} onClick={handleNextRound}>
              Next Round →
            </button>
          </div>
        </div>
      )}

      {/* watermark */}
      <p style={{ position:"fixed", bottom:12, left:"50%", transform:"translateX(-50%)",
        fontFamily:"'Raleway',sans-serif", fontSize:"9px", letterSpacing:"3px",
        color:"rgba(200,180,255,.15)", zIndex:1, pointerEvents:"none", whiteSpace:"nowrap" }}>
        MUNDUS · FIND THE TRUTH
      </p>
    </div>
  );
}
