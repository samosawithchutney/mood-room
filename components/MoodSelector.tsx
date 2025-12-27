import { Mood } from "../types/mood";

type Props = {
  selected: Mood;
  setSelected: (m: Mood) => void;
};

const moods: Mood[] = ["chill", "melancholy", "party", "love"];

export default function MoodSelector({ selected, setSelected }: Props) {
  return (
    <div className="mood-selector">
      {moods.map((m) => (
        <button
          key={m}
          onClick={() => setSelected(m)}
          className={`mood-btn mood-${m} ${
            selected === m ? "active" : ""
          }`}
        >
          {m.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
