import { useEffect, useState } from "react";
import { Mood } from "../types/mood";


const ICONS = [
  "/icons/note-single.png",
  "/icons/note-double.png",
  "/icons/note-score.png",
];

export default function EmojiField({ mood }: { mood: Mood }) {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    const count =
      mood === "party" ? 18 :
      mood === "love" ? 10 :
      mood === "melancholy" ? 6 :
      8;

    const generated = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      icon: ICONS[Math.floor(Math.random() * ICONS.length)],
    }));

    setItems(generated);
  }, [mood]);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems((prev) =>
        prev.map((p) => {
          let x = p.x + p.vx;
          let y = p.y + p.vy;

          if (x < 0 || x > window.innerWidth - 40) p.vx *= -1;
          if (y < 0 || y > window.innerHeight - 40) p.vy *= -1;

          return { ...p, x, y };
        })
      );
    }, 16);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="emoji-layer">
      {items.map((p) => (
        <img
          key={p.id}
          src={p.icon}
          className={`music-icon glow-${mood}`}
          style={{ left: p.x, top: p.y }}
        />
      ))}
    </div>
  );
}
