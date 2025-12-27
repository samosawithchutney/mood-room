import { useEffect, useState } from "react";
import { Mood } from "../types/mood";

export default function RoomStatus({ mood }: { mood: Mood }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="room-status">
      <div>MOOD: {mood.toUpperCase()}</div>
      <div>TIME: {time}</div>
      <div>STATE: LISTENING</div>
    </div>
  );
}
