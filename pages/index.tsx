import { useState } from "react";
import MoodSelector from "../components/MoodSelector";
import EmojiField from "../components/EmojiField";
import VergilIdle from "../components/VergilIdle";
import MusicPlayer from "../components/MusicPlayer";
import BeatParticles from "../components/BeatParticles";
import RoomStatus from "../components/RoomStatus";


import { Mood } from "../types/mood";

export default function Home() {
  const [mood, setMood] = useState<Mood>("chill");

  return (
    <>
      {/* 🌄 BACKGROUND */}
      <div className="background" />
      <RoomStatus mood={mood} />


      {/* 🎛 UI */}
      <div className="ui-layer">
        <h1 className="retro-title">Mood Room — Retro Edition</h1>
        <MoodSelector selected={mood} setSelected={setMood} />
      </div>
      <MusicPlayer mood={mood} />


      {/* 🎵 FLOATING ICONS */}
      <EmojiField mood={mood} />

      <BeatParticles mood={mood} />


      {/* 🧍 VERGIL */}
    <div className="vergil-layer">
      <VergilIdle mood={mood} />
        <div className="vergil-caption">
          a cool character designed by Akhil ;)
        </div>
    </div>
    {/* © WATERMARK */}
    <div className="watermark">
      © Akhil
    </div>

    </>
  );
}
