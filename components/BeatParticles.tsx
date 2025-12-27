import { useEffect, useRef } from "react";
import { Mood } from "../types/mood";

const colors: Record<Mood, string> = {
  chill: "#7dd3fc",
  melancholy: "#a5b4fc",
  party: "#f472b6",
  love: "#fb7185",
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
};

export default function BeatParticles({ mood }: { mood: Mood }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const loop = () => {
      requestAnimationFrame(loop);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.current.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;

        ctx.fillStyle = colors[mood];
        ctx.globalAlpha = Math.max(p.life / 30, 0);

        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();

        if (p.life <= 0) particles.current.splice(i, 1);
      });

      ctx.globalAlpha = 1;
    };

    loop();
    return () => window.removeEventListener("resize", resize);
  }, [mood]);

  /* 🔥 Listen to bass variable */
  useEffect(() => {
    const interval = setInterval(() => {
      const bass = parseFloat(
        getComputedStyle(document.documentElement)
          .getPropertyValue("--bass")
      );

      if (bass > 0.55) {
        for (let i = 0; i < 12; i++) {
          particles.current.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 6,
            vy: (Math.random() - 0.5) * 6,
            life: 30,
          });
        }
      }
    }, 60);

    return () => clearInterval(interval);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 4,
        pointerEvents: "none",
      }}
    />
  );
}
