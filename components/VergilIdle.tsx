import { Mood } from "../types/mood";

export default function VergilIdle({ mood }: { mood: Mood }) {
  return (
    <img
      src="/images/vergil.png"
      alt="Vergil"
      className={`vergil idle-breathe`}
      draggable={false}
    />
  );
}
