import { useState } from "react";
import Card from "../components/Card";
import HeartFireworks from "../components/HeartFireworks";

export default function ValentineFinal() {
  const [fire, setFire] = useState(false);

  return (
    <Card>
      <h2 className="text-pink-400 text-sm">Our Valentine Week</h2>
      <h1 className="text-4xl font-bold text-pink-600">
        Happy Valentine’s Day ❤️
      </h1>

      <button
        onClick={() => setFire(true)}
        className="mt-8 bg-pink-500 text-white px-6 py-3 rounded-full"
      >
        Celebrate 🎆
      </button>

      <HeartFireworks show={fire} />
    </Card>
  );
}
