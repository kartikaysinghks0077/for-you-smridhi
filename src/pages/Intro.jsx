import Card from "../components/Card";
import { motion } from "framer-motion";

export default function Intro({ next }) {
  return (
    <Card>
      <motion.h1
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-4xl font-bold text-pink-600"
      >
        Hiii My cutuuu Bachha 💖
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-8 text-gray-600"
      >
       Smridhi, I made something special for you ✨
      </motion.p>

      <motion.button
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.1 }}
        onClick={next}
        className="mt-12 bg-pink-500 text-white px-8 py-3 rounded-full text-lg shadow-lg"
      >
        Tap to Enter 💌
      </motion.button>
    </Card>
  );
}
