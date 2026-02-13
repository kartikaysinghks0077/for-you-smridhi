import { useEffect, useState } from "react";

export default function HeartFireworks({ show }) {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    if (!show) return;

    const interval = setInterval(() => {
      setHearts(prev => [
        ...prev,
        {
          id: Date.now(),
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
        },
      ]);
    }, 120);

    return () => clearInterval(interval);
  }, [show]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 pointer-events-none">
      {hearts.map(h => (
        <span
          key={h.id}
          style={{ left: h.x, top: h.y }}
          className="absolute text-3xl animate-ping"
        >
          💖
        </span>
      ))}
    </div>
  );
}
