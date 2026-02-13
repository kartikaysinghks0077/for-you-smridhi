import { useState } from "react";
import Card from "../components/Card";
import { motion } from "framer-motion";
import HeartFireworks from "../components/HeartFireworks";

export default function ValentineWeek() {
  const [fireworks, setFireworks] = useState(false);
  const [gift, setGift] = useState("");

  const showGift = (type) => {
    if (type === "rose") setGift("🌹");
    if (type === "ring") setGift("💍✨");
    if (type === "choco") setGift("🍫");
    if (type === "teddy") setGift("🧸💖");
    if (type === "promise") setGift("🤝❤️");
    if (type === "hug") setGift("🤗💖");
    if (type === "kiss") setGift("💋💋💋");
    if (type === "love") setGift("💖💖💖");
  };

  // ✅ Proper button component
  const Button = ({ text, action }) => (
    <button
      onClick={action}
      className="bg-pink-500 text-white px-4 py-2 rounded-full"
    >
      {text}
    </button>
  );

  return (
    <Card>
      <h1 className="text-3xl font-bold text-pink-600">
        Valentine Week 💖
      </h1>

      <div className="grid grid-cols-2 gap-3 mt-6">
        <Button text="🌹 Rose Day" action={() => showGift("rose")} />
        <Button text="💍 Propose Day" action={() => showGift("ring")} />
        <Button text="🍫 Chocolate Day" action={() => showGift("choco")} />
        <Button text="🧸 Teddy Day" action={() => showGift("teddy")} />
        <Button text="🤝 Promise Day" action={() => showGift("promise")} />
        <Button text="🤗 Hug Day" action={() => showGift("hug")} />
        <Button text="💋 Kiss Day" action={() => showGift("kiss")} />
        <Button
          text="❤️ Valentine Day"
          action={() => {
            showGift("love");
            setFireworks(true);
          }}
        />
      </div>

      {gift && (
        <motion.div
          key={gift}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-7xl mt-6"
        >
          {gift}
        </motion.div>
      )}

      <HeartFireworks show={fireworks} />
    </Card>
  );
}
