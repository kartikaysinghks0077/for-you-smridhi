import { useEffect, useRef } from "react";

export default function MusicPlayer({ play }) {
  const audioRef = useRef(null);
  const hasPlayed = useRef(false); // 🟢 prevents replay

  useEffect(() => {
    if (play && audioRef.current && !hasPlayed.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch(() => {});
      hasPlayed.current = true; // 🟢 play only once
    }
  }, [play]);

  return (
    <audio ref={audioRef} loop>
      <source src="/tera.mp3" type="audio/mpeg" />
    </audio>
  );
}
