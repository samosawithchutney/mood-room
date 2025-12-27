import { useEffect, useRef, useState } from "react";
import { Mood } from "../types/mood";
import { musicMap } from "../lib/music";

type Props = { mood: Mood };

const moodGradients: Record<Mood, [string, string]> = {
  chill: ["#7dd3fc", "#38bdf8"],
  melancholy: ["#a5b4fc", "#818cf8"],
  party: ["#f472b6", "#ec4899"],
  love: ["#fb7185", "#f43f5e"],
};

export default function MusicPlayer({ mood }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);

  const tracks = musicMap[mood];

  // 🎲 CHANGE TRACK + AUTO PLAY ON MOOD CHANGE
  useEffect(() => {
    const r = Math.floor(Math.random() * tracks.length);
    setTrackIndex(r);

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = tracks[r];
      audioRef.current.volume = volume;

      setupAudio();
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {});
    }
  }, [mood]);

  // 🔊 VOLUME
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  // 🔁 AUTO PLAY NEXT TRACK ON END (LOOP)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      const nextIndex = (trackIndex + 1) % tracks.length;
      setTrackIndex(nextIndex);
      audio.src = tracks[nextIndex];
      audio.play().catch(() => {});
    };

    audio.addEventListener("ended", handleEnded);
    return () => audio.removeEventListener("ended", handleEnded);
  }, [trackIndex, mood]);

  // 🎧 AUDIO CONTEXT + ANALYSER
  const setupAudio = () => {
    if (!audioRef.current || audioCtxRef.current) return;

    const ctx = new AudioContext();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;

    const src = ctx.createMediaElementSource(audioRef.current);
    src.connect(analyser);
    analyser.connect(ctx.destination);

    audioCtxRef.current = ctx;
    analyserRef.current = analyser;

    draw();
  };

  // 🎨 VISUALIZER
  const draw = () => {
    const canvas = canvasRef.current;
    const analyser = analyserRef.current;
    if (!canvas || !analyser) return;

    const ctx = canvas.getContext("2d")!;
    const data = new Uint8Array(analyser.frequencyBinCount);
    canvas.width = 300;
    canvas.height = 90;

    const [c1, c2] = moodGradients[mood];

    const loop = () => {
      requestAnimationFrame(loop);
      analyser.getByteFrequencyData(data);

      const bass = data.slice(0, 8).reduce((a, b) => a + b, 0) / 2040;
      document.documentElement.style.setProperty("--bass", bass.toString());

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      grad.addColorStop(0, c1);
      grad.addColorStop(1, c2);
      ctx.fillStyle = grad;

      const barW = canvas.width / data.length;

      data.forEach((v, i) => {
        const h = v * 0.85;
        ctx.fillRect(
          i * barW,
          canvas.height - h,
          barW - 2,
          h
        );
      });
    };

    loop();
  };

  const play = async () => {
    setupAudio();
    await audioCtxRef.current?.resume();
    await audioRef.current?.play();
    setIsPlaying(true);
  };

  const pause = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
  };

  const next = () => {
    const i = (trackIndex + 1) % tracks.length;
    setTrackIndex(i);
    if (audioRef.current) {
      audioRef.current.src = tracks[i];
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const prev = () => {
    const i = (trackIndex - 1 + tracks.length) % tracks.length;
    setTrackIndex(i);
    if (audioRef.current) {
      audioRef.current.src = tracks[i];
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  return (
    <div className={`music-player music-${mood}`}>
      <audio ref={audioRef} preload="auto" />

      <div className="player-title">NOW PLAYING</div>

      <canvas ref={canvasRef} style={{ width: "100%", marginBottom: 18 }} />

      <div className="player-controls">
        <button onClick={prev}>⏮</button>
        {!isPlaying ? (
          <button className="play" onClick={play}>▶</button>
        ) : (
          <button className="play" onClick={pause}>⏸</button>
        )}
        <button onClick={next}>⏭</button>
      </div>

      <div className="volume-row">
        <span className="volume-icon">🔊</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
        />
      </div>
    </div>
  );
}