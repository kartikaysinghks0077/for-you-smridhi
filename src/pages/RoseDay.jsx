import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Card from "../components/Card";

export default function RoseDay({ next }) {
  const [petals, setPetals] = useState(8);
  const [fallen, setFallen] = useState([]);

  const pluckPetal = () => {
    if (petals <= 0) return;

    setFallen(prev => [
      ...prev,
      { id: Date.now(), left: Math.random() * 80 }
    ]);

    setPetals(petals - 1);
  };

  return (
    <Card>
      {/* HEADER */}
      <h2 className="text-pink-400 text-sm">Our Valentine Week</h2>
      <h1 className="text-3xl font-bold text-pink-600">Rose Day 🌹</h1>

      {/* ROMANTIC TEXT */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-pink-600 mt-2 text-lg"
      >
        This real rose is for you babeee 💖
      </motion.p>

      {/* REAL ROSE GIF */}
      <motion.div
        drag
        dragElastic={0.2}
        whileTap={{ scale: 0.95 }}
        className="flex justify-center mt-6"
      >
        <img
          src="/rose.gif"
          className="w-40 max-h-48 object-contain drop-shadow-2xl"
        />
      </motion.div>

      {/* PLUCK BUTTON */}
      <button
        onClick={pluckPetal}
        className="mt-6 bg-pink-500 text-white px-6 py-3 rounded-full"
      >
        Pluck Petal 🌸 ({petals})
      </button>

      {/* FALLING PETALS */}
      <div className="relative h-28 mt-3">
        <AnimatePresence>
          {fallen.map(p => (
            <motion.span
              key={p.id}
              initial={{ y: -20, opacity: 1 }}
              animate={{ y: 120, opacity: 0 }}
              exit={{ opacity: 0 }}
              style={{ left: `${p.left}%` }}
              className="absolute text-3xl"
            >
              🌸
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      {/* FINAL MESSAGE */}
      {petals === 0 && (
        <motion.p
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-xl text-pink-600 mt-2"
        >
          She loves me ❤️ She loves me forever 💖
        </motion.p>
      )}

      {/* NEXT BUTTON */}
      <button
        onClick={next}
        className="mt-5 bg-purple-500 text-white px-6 py-2 rounded-full"
      >
        Next Day ➡️
      </button>
    </Card>
  );
}
