import { useState, useCallback, useRef, useEffect } from "react";

const MESSAGES = [
  { text: "Your smile has its own gravity, pulling everyone into a happier mood.", emoji: "💫" },
  { text: "In a world full of temporary trends, you are an absolute classic.", emoji: "🪐" },
  { text: "You have this rare magical ability to make the hardest days feel completely effortless.", emoji: "✨" },
  { text: "You are the kind of special person who makes the universe feel infinitely brighter.", emoji: "🌟" },
  { text: "Today is all about celebrating the incredible, irreplaceable soul that you are.", emoji: "🎂" },
];

const STARS = Array.from({ length: 140 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 0.5,
  dur: Math.random() * 3 + 2.5,
  delay: Math.random() * 7,
  opacity: Math.random() * 0.55 + 0.25,
}));

const NEON_COLORS = [
  "#d8b4fe","#c084fc","#a78bfa","#818cf8","#f0abfc",
  "#e879f9","#f472b6","#fb7185","#fde68a","#a5f3fc",
];

function HeartSVG({ color }) {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" style={{ filter: `drop-shadow(0 0 7px ${color})` }}>
      <path d="M12 20.5C6.5 14.5 2 11 2 7a5 5 0 0 1 10 0 5 5 0 0 1 10 0c0 4-4.5 7.5-10 13.5z" fill={color} />
    </svg>
  );
}

function StarSVG({ color }) {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" style={{ filter: `drop-shadow(0 0 7px ${color})` }}>
      <polygon points="12,2 15,9 22,9 17,14 19,21 12,17 5,21 7,14 2,9 9,9" fill={color} />
    </svg>
  );
}

function SparkleSVG({ color }) {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" style={{ filter: `drop-shadow(0 0 8px ${color})` }}>
      <path d="M12 2l1.5 8.5L22 12l-8.5 1.5L12 22l-1.5-8.5L2 12l8.5-1.5z" fill={color} />
    </svg>
  );
}

function MoonSVG({ color }) {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" style={{ filter: `drop-shadow(0 0 7px ${color})` }}>
      <path d="M21 12.79A9 9 0 0 1 11.21 3a7 7 0 1 0 9.79 9.79z" fill={color} />
    </svg>
  );
}

function PolaroidSVG({ color }) {
  return (
    <svg width="44" height="48" viewBox="0 0 44 48" style={{ filter: `drop-shadow(0 0 10px ${color})` }}>
      <rect x="2" y="2" width="40" height="44" rx="3" fill="#fefce8" opacity="0.97" />
      <rect x="6" y="6" width="32" height="26" rx="1.5" fill={color} opacity="0.75" />
      <rect x="6" y="36" width="22" height="3" rx="1.5" fill="#d1d5db" opacity="0.6" />
      <rect x="6" y="41" width="14" height="2" rx="1" fill="#d1d5db" opacity="0.4" />
    </svg>
  );
}

const SHAPES = ["heart", "star", "sparkle", "moon", "polaroid"];
const SHAPE_MAP = { heart: HeartSVG, star: StarSVG, sparkle: SparkleSVG, moon: MoonSVG, polaroid: PolaroidSVG };
let pid = 0;

export default function BirthdayWish() {
  const [particles, setParticles] = useState([]);
  const [message, setMessage] = useState(null);
  const [msgKey, setMsgKey] = useState(0);
  const [msgIdxRef] = useState({ v: -1 });
  const containerRef = useRef(null);

  useEffect(() => {
    const s = document.createElement("style");
    s.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');
      @keyframes floatUp {
        0%   { transform: translateY(0px) translateX(0px) rotate(var(--rs)) scale(1.1); opacity: 1; }
        20%  { opacity: 1; }
        80%  { opacity: 0.7; }
        100% { transform: translateY(-340px) translateX(var(--dx)) rotate(var(--re)) scale(0.3); opacity: 0; }
      }
      @keyframes twinkle {
        0%,100% { opacity: var(--bo); transform: scale(1); }
        50%     { opacity: 0.05; transform: scale(0.5); }
      }
      @keyframes titleDrift {
        0%,100% { transform: translateY(0px) rotate(-0.3deg); }
        50%     { transform: translateY(-9px) rotate(0.3deg); }
      }
      @keyframes msgReveal {
        0%   { opacity: 0; transform: scale(0.82) translateY(18px); }
        60%  { transform: scale(1.03) translateY(-2px); }
        100% { opacity: 1; transform: scale(1) translateY(0); }
      }
      @keyframes shimmerText {
        0%   { background-position: 200% center; }
        100% { background-position: -200% center; }
      }
      @keyframes orbRing {
        from { transform: rotate(0deg); }
        to   { transform: rotate(360deg); }
      }
      @keyframes hintFloat {
        0%,100% { opacity: 0.35; transform: translateY(0); }
        50%     { opacity: 0.7; transform: translateY(-5px); }
      }
      @keyframes cardGlow {
        0%,100% { box-shadow: 0 0 24px rgba(168,85,247,0.25), 0 20px 60px rgba(0,0,0,0.6); }
        50%     { box-shadow: 0 0 40px rgba(192,132,252,0.4), 0 20px 60px rgba(0,0,0,0.6); }
      }
      @keyframes ripple {
        0%   { transform: scale(0); opacity: 0.6; }
        100% { transform: scale(4); opacity: 0; }
      }
      .bday-particle { animation: floatUp 3s cubic-bezier(0.22,0.61,0.36,1) forwards; }
      .bday-hint { animation: hintFloat 2.4s ease-in-out infinite; }
    `;
    document.head.appendChild(s);
    return () => document.head.removeChild(s);
  }, []);

  const handlePointerDown = useCallback((e) => {
    e.preventDefault();
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = (e.touches ? e.touches[0] : e).clientX - rect.left;
    const cy = (e.touches ? e.touches[0] : e).clientY - rect.top;

    const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    const color = NEON_COLORS[Math.floor(Math.random() * NEON_COLORS.length)];
    const dx = (Math.random() - 0.5) * 120;
    const rs = Math.random() * 30 - 15;
    const re = rs + (Math.random() - 0.5) * 200;
    const id = ++pid;
    setParticles(prev => [...prev, { id, x: cx, y: cy, shape, color, dx, rs, re }]);
    setTimeout(() => setParticles(prev => prev.filter(p => p.id !== id)), 3200);

    const next = (msgIdxRef.v + 1) % MESSAGES.length;
    msgIdxRef.v = next;
    setMessage(MESSAGES[next]);
    setMsgKey(k => k + 1);
  }, [msgIdxRef]);

  return (
    <div
      ref={containerRef}
      onTouchStart={handlePointerDown}
      onMouseDown={handlePointerDown}
      style={{
        width: "100%",
        minHeight: "100svh",
        background: "linear-gradient(168deg, #0d0d1a 0%, #080812 45%, #050510 100%)",
        position: "relative",
        overflow: "hidden",
        touchAction: "manipulation",
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
        cursor: "default",
        fontFamily: "'DM Sans', sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Nebula blobs */}
      {[
        { top: "-8%", left: "-12%", w: "65%", h: "58%", c: "rgba(88,28,220,0.13)" },
        { bottom: "5%",  right: "-18%", w: "70%", h: "55%", c: "rgba(168,85,247,0.11)" },
        { top: "35%",  right: "5%",  w: "45%", h: "45%", c: "rgba(236,72,153,0.09)" },
        { top: "50%",  left: "-5%", w: "40%", h: "40%", c: "rgba(99,102,241,0.08)" },
      ].map((b, i) => (
        <div key={i} style={{
          position: "absolute", pointerEvents: "none",
          top: b.top, bottom: b.bottom, left: b.left, right: b.right,
          width: b.w, height: b.h,
          background: `radial-gradient(ellipse, ${b.c} 0%, transparent 72%)`,
        }} />
      ))}

      {/* Stars */}
      {STARS.map(s => (
        <div key={s.id} style={{
          position: "absolute",
          left: `${s.x}%`, top: `${s.y}%`,
          width: `${s.size}px`, height: `${s.size}px`,
          borderRadius: "50%",
          background: s.size > 1.6 ? `radial-gradient(circle, #fff 20%, rgba(192,132,252,0.5) 100%)` : "white",
          "--bo": s.opacity,
          opacity: s.opacity,
          animation: `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite`,
          pointerEvents: "none",
        }} />
      ))}

      {/* Header region */}
      <div style={{
        width: "100%",
        textAlign: "center",
        paddingTop: "clamp(36px, 10vh, 68px)",
        paddingBottom: "8px",
        position: "relative",
        zIndex: 2,
        pointerEvents: "none",
      }}>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "clamp(10px, 3vw, 13px)",
          fontWeight: 400,
          color: "rgba(192,132,252,0.55)",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          margin: "0 0 10px",
        }}>
          ✦ an antigravity serenade ✦
        </p>

        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(28px, 8.5vw, 44px)",
          fontWeight: 300,
          color: "white",
          margin: "0 0 2px",
          lineHeight: 1.18,
          animation: "titleDrift 5s ease-in-out infinite",
          textShadow: "0 0 50px rgba(192,132,252,0.7), 0 0 100px rgba(168,85,247,0.3)",
          letterSpacing: "0.01em",
        }}>
          Happy Birthday,
        </h1>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: "italic",
          fontSize: "clamp(32px, 9.5vw, 50px)",
          fontWeight: 600,
          margin: 0,
          lineHeight: 1.15,
          letterSpacing: "-0.01em",
          background: "linear-gradient(110deg, #e9d5ff 0%, #c084fc 28%, #f0abfc 52%, #fde68a 72%, #a5f3fc 100%)",
          backgroundSize: "250% auto",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          animation: "shimmerText 5s linear infinite",
        }}>
          Special One ✨
        </h1>
      </div>

      {/* Celestial image */}
      <div style={{
        marginTop: "clamp(16px, 4vh, 28px)",
        position: "relative",
        zIndex: 2,
        pointerEvents: "none",
        width: "min(220px, 60vw)",
      }}>
        {/* Orbital ring decorative */}
        <div style={{
          position: "absolute",
          top: "50%", left: "50%",
          width: "280px", height: "280px",
          transform: "translate(-50%,-50%)",
          border: "1px solid rgba(192,132,252,0.12)",
          borderRadius: "50%",
          animation: "orbRing 18s linear infinite",
        }}>
          <div style={{
            position: "absolute", top: "-4px", left: "50%",
            width: "8px", height: "8px",
            borderRadius: "50%",
            background: "#c084fc",
            boxShadow: "0 0 10px #c084fc",
            transform: "translateX(-50%)",
          }} />
        </div>
        <div style={{
          position: "absolute",
          top: "50%", left: "50%",
          width: "240px", height: "240px",
          transform: "translate(-50%,-50%)",
          border: "1px solid rgba(240,171,252,0.08)",
          borderRadius: "50%",
          animation: "orbRing 24s linear infinite reverse",
        }}>
          <div style={{
            position: "absolute", bottom: "-4px", left: "50%",
            width: "6px", height: "6px",
            borderRadius: "50%",
            background: "#f0abfc",
            boxShadow: "0 0 8px #f0abfc",
            transform: "translateX(-50%)",
          }} />
        </div>

        <div style={{
          borderRadius: "20px",
          overflow: "hidden",
          border: "1px solid rgba(192,132,252,0.3)",
          animation: "cardGlow 3.5s ease-in-out infinite",
          position: "relative",
        }}>
          <img
            src="https://images.unsplash.com/photo-1538370965046-79c0d6907d47?w=500"
            alt="Celestial cosmos"
            draggable="false"
            style={{
              width: "100%",
              height: "150px",
              objectFit: "cover",
              display: "block",
              WebkitUserDrag: "none",
            }}
          />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(180deg, transparent 35%, rgba(5,5,16,0.85) 100%)",
          }} />
          <div style={{
            position: "absolute",
            bottom: "10px",
            left: 0, right: 0,
            textAlign: "center",
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: "12px",
            color: "rgba(192,132,252,0.8)",
            letterSpacing: "0.15em",
          }}>
            infinite cosmos · infinite you
          </div>
        </div>
      </div>

      {/* Message zone */}
      <div style={{
        margin: "clamp(20px,5vh,36px) 20px 0",
        width: "calc(100% - 40px)",
        maxWidth: "400px",
        minHeight: "130px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        zIndex: 2,
        pointerEvents: "none",
      }}>
        {message ? (
          <div
            key={msgKey}
            style={{
              width: "100%",
              background: "rgba(255,255,255,0.038)",
              border: "1px solid rgba(192,132,252,0.22)",
              borderRadius: "22px",
              padding: "22px 22px 24px",
              textAlign: "center",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              boxShadow: "0 8px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)",
              animation: "msgReveal 0.55s cubic-bezier(0.34,1.56,0.64,1) both",
            }}
          >
            <div style={{ fontSize: "clamp(26px, 7vw, 34px)", marginBottom: "13px", lineHeight: 1 }}>
              {message.emoji}
            </div>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(17px, 5vw, 21px)",
              fontWeight: 400,
              fontStyle: "italic",
              color: "rgba(255,255,255,0.91)",
              margin: 0,
              lineHeight: 1.55,
              letterSpacing: "0.008em",
            }}>
              {message.text}
            </p>
            <div style={{
              marginTop: "16px",
              height: "1px",
              background: "linear-gradient(90deg, transparent, rgba(192,132,252,0.4), transparent)",
            }} />
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "11px",
              color: "rgba(192,132,252,0.45)",
              margin: "10px 0 0",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}>
              tap again for more ✦
            </p>
          </div>
        ) : (
          <div className="bday-hint" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "38px", marginBottom: "12px" }}>✨</div>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(12px, 3.5vw, 14px)",
              color: "rgba(255,255,255,0.32)",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              margin: 0,
            }}>
              tap anywhere · begin the magic
            </p>
          </div>
        )}
      </div>

      {/* Bottom signature */}
      <div style={{
        marginTop: "auto",
        paddingBottom: "clamp(20px, 5vh, 36px)",
        paddingTop: "20px",
        textAlign: "center",
        zIndex: 2,
        pointerEvents: "none",
      }}>
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: "italic",
          fontSize: "clamp(13px, 3.5vw, 15px)",
          color: "rgba(192,132,252,0.3)",
          letterSpacing: "0.1em",
          margin: 0,
        }}>
          ✦ written among the stars, for you ✦
        </p>
      </div>

      {/* Floating particles */}
      {particles.map(p => {
        const Shape = SHAPE_MAP[p.shape];
        return (
          <div
            key={p.id}
            className="bday-particle"
            style={{
              position: "absolute",
              left: p.x - 17,
              top: p.y - 17,
              zIndex: 20,
              pointerEvents: "none",
              "--dx": `${p.dx}px`,
              "--rs": `${p.rs}deg`,
              "--re": `${p.re}deg`,
            }}
          >
            <Shape color={p.color} />
          </div>
        );
      })}

      {/* Ripple on tap — subtle */}
      {particles.slice(-1).map(p => (
        <div
          key={`ripple-${p.id}`}
          style={{
            position: "absolute",
            left: p.x - 20,
            top: p.y - 20,
            width: 40,
            height: 40,
            borderRadius: "50%",
            border: `1px solid ${p.color}`,
            pointerEvents: "none",
            zIndex: 15,
            opacity: 0,
            animation: "ripple 0.7s ease-out forwards",
          }}
        />
      ))}
    </div>
  );
}
