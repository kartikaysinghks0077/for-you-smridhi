import { useState } from "react";
import { motion } from "framer-motion";
import Card from "../components/Card";

export default function ProposeDay({ next }) {
  const [opened, setOpened] = useState(false);

  return (
    <Card>
      {/* HEADER */}
      <h2 className="text-pink-400 text-sm">Our Valentine Week</h2>
      <h1 className="text-3xl font-bold text-pink-600">Propose Day 💍</h1>

      {/* TEXT */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-pink-600 mt-2 text-lg"
      >
        I have something special for you 💖
      </motion.p>

      {/* RING GIF */}
      <motion.div
        className="flex justify-center mt-6"
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpened(true)}
      >
        <img
          src="/ring.gif"
          className="w-40 max-h-48 object-contain drop-shadow-2xl cursor-pointer"
        />
      </motion.div>

      {/* MESSAGE AFTER CLICK */}
      {opened && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="mt-4"
        >
          <h2 className="text-2xl text-pink-600 font-semibold">
            Will you be mine forever? 💖
          </h2>
        </motion.div>
      )}

      {/* NEXT BUTTON */}
      <button
        onClick={next}
        className="mt-6 bg-purple-500 text-white px-6 py-2 rounded-full"
      >
        Next Day ➡️
      </button>
    </Card>
  );
}
