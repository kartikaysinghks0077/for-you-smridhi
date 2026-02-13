import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Card from "../components/Card";

const emojis = ["🌹","💍","🍫","🧸","💋","🤗","🤝","💖"];

const shuffleCards = () => {
  const doubled = [...emojis, ...emojis];
  return doubled
    .sort(() => Math.random() - 0.5)
    .map((emoji, index) => ({
      id: index,
      emoji,
      flipped: false,
      matched: false
    }));
};

export default function MemoryGame({ next }) {
  const [cards, setCards] = useState(shuffleCards());
  const [selected, setSelected] = useState([]);
  const [completed, setCompleted] = useState(false);

  const flipCard = (card) => {
    if (selected.length === 2 || card.flipped || card.matched) return;

    const newCards = cards.map(c =>
      c.id === card.id ? { ...c, flipped: true } : c
    );

    setCards(newCards);
    setSelected([...selected, card]);
  };

  // 🔥 Check match whenever 2 cards selected
  useEffect(() => {
    if (selected.length !== 2) return;

    setTimeout(() => {
      if (selected[0].emoji === selected[1].emoji) {
        setCards(prev =>
          prev.map(c =>
            c.emoji === selected[0].emoji ? { ...c, matched: true } : c
          )
        );
      } else {
        setCards(prev =>
          prev.map(c =>
            c.matched ? c : { ...c, flipped: false }
          )
        );
      }

      setSelected([]);
    }, 700);
  }, [selected]);

  // 🔥 Detect win properly
  useEffect(() => {
    if (cards.every(card => card.matched)) {
      setCompleted(true);
    }
  }, [cards]);

  const resetGame = () => {
    setCards(shuffleCards());
    setCompleted(false);
  };

  return (
    <Card>
      <h2 className="text-pink-400 text-sm">Mini Game 💖</h2>
      <h1 className="text-3xl font-bold text-pink-600">
        Match The Love Cards 🧠
      </h1>

      <div className="grid grid-cols-4 gap-3 mt-6">
        {cards.map(card => (
          <motion.div
            key={card.id}
            onClick={() => flipCard(card)}
            className="h-16 bg-pink-200 rounded-xl flex items-center justify-center text-2xl cursor-pointer"
            whileTap={{ scale: 0.9 }}
          >
            {card.flipped || card.matched ? card.emoji : "💖"}
          </motion.div>
        ))}
      </div>

      {/* 🎉 WIN MESSAGE */}
      {completed && (
        <>
          <motion.h2
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="mt-6 text-2xl text-pink-600"
          >
            You unlocked Valentine Week 💖
          </motion.h2>

          <button
            onClick={next}
            className="mt-4 bg-purple-500 text-white px-6 py-2 rounded-full"
          >
            Continue ➡️
          </button>
        </>
      )}

      {/* RESET BUTTON */}
      <button
        onClick={resetGame}
        className="mt-4 text-pink-500 underline"
      >
        Reset Game 🔄
      </button>
    </Card>
  );
}
