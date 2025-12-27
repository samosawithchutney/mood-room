// components/Background.tsx

type Mood = "chill" | "hype" | "melancholy" | "angry" | "mysterious";

export default function Background({ mood }: { mood: Mood }) {
  return (
    <div className="fixed inset-0 -z-10">
      {/* BASE IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/bg-red-castle.png')",
        }}
      />

      {/* GRAIN OVERLAY */}
      <div
        className="absolute inset-0 opacity-30 mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: "url('/images/grain.jpg')",
        }}
      />

      {/* MOOD COLOR TINT */}
      <div
        className="absolute inset-0 pointer-events-none transition-colors duration-500"
        style={{
          backgroundColor:
            mood === "angry"
              ? "rgba(255,0,0,0.15)"
              : mood === "chill"
              ? "rgba(100,180,255,0.12)"
              : mood === "melancholy"
              ? "rgba(120,150,255,0.12)"
              : mood === "mysterious"
              ? "rgba(180,120,255,0.12)"
              : "rgba(255,120,150,0.12)",
        }}
      />
    </div>
  );
}
