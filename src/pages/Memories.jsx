import { useState } from "react";
import { motion } from "framer-motion";
import Card from "../components/Card";

const memories = [
  {
    photo: "/photos/photo1.png",
    caption: "How it started ❤️"
  },
  {
    photo: "/photos/photo2.jpeg",
    caption: "How it is going Now 😂"
  },
  {
    photo: "/photos/photo3.jpeg",
    caption: "My Favourite Smile 😍"
  },
  {
    photo: "/photos/photo4.jpeg",
    caption: "My Cutiepie 💕 "
  },
  {
    photo: "/photos/photo5.jpeg",
    caption: "Perfect us Forever ♾️"
  }
];

export default function Memories({ next }) {
  const [index, setIndex] = useState(0);

  const nextPhoto = () =>
    setIndex((index + 1) % memories.length);

  return (
    <Card>
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-3xl font-bold text-pink-600"
      >
        Our Memories 📸
      </motion.h1>

      {/* PHOTO */}
      <motion.img
        key={index}
        src={memories[index].photo}
        initial={{ x: 120, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mt-6 rounded-2xl shadow-lg"
      />

      {/* CAPTION */}
      <motion.p
        key={memories[index].caption}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4 text-lg text-pink-600 font-medium"
      >
        {memories[index].caption}
      </motion.p>

      <button
        onClick={nextPhoto}
        className="mt-6 bg-pink-500 text-white px-6 py-2 rounded-full"
      >
        Next Photo ➡️
      </button>

      <button
        onClick={next}
        className="mt-3 bg-purple-500 text-white px-6 py-2 rounded-full"
      >
        Continue 💌
      </button>
    </Card>
  );
}
