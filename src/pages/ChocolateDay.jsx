import { useState } from "react";
import { motion } from "framer-motion";
import Card from "../components/Card";

export default function ChocolateDay({ next }) {
  const [showMsg, setShowMsg] = useState(false);

  return (
    <Card>
      <h2 className="text-pink-400 text-sm">Our Valentine Week</h2>
      <h1 className="text-3xl font-bold text-pink-600">Chocolate Day 🍫</h1>

      <motion.p initial={{opacity:0}} animate={{opacity:1}} className="text-pink-600 mt-2 text-lg">
        Something sweet for my sweet girl 💖
      </motion.p>

      <motion.div className="flex justify-center mt-6" whileTap={{scale:.95}} onClick={()=>setShowMsg(true)}>
        <img src="/chocolate.gif" className="w-40 max-h-48 object-contain drop-shadow-2xl cursor-pointer"/>
      </motion.div>

      {showMsg && (
        <motion.h2 initial={{scale:0}} animate={{scale:1}} className="mt-4 text-2xl text-pink-600">
          Life is sweeter with you 🍫💖
        </motion.h2>
      )}

      <button onClick={next} className="mt-6 bg-purple-500 text-white px-6 py-2 rounded-full">
        Next Day ➡️
      </button>
    </Card>
  );
}
