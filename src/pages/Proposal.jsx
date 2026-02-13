import { useState } from "react";
import Card from "../components/Card";
import { motion, AnimatePresence } from "framer-motion";

export default function Proposal({ next }) {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [yesScale, setYesScale] = useState(1);
  const [showLove, setShowLove] = useState(false);
  const [noIndex, setNoIndex] = useState(0);

  const noTexts = [
    "NO 😭",
    "Are you serious?? 😭",
    "Please nooo 🥺",
    "Think again 😢",
    "You can't click me 😜",
    "Last chance 😭",
    "I will cry 😭",
    "Please press YES 🥹"
  ];

  const moveNoButton = () => {
    const x = Math.random() * 160 - 80;
    const y = Math.random() * 100 - 50;
    setNoPos({ x, y });

    // YES grows 😈
    setYesScale(prev => prev + 0.12);

    // Change NO text every hover
    setNoIndex(prev => (prev + 1) % noTexts.length);
  };

  const handleYes = () => {
    setShowLove(true);
    setTimeout(next, 2600);
  };

  return (
    <Card>
      {/* QUESTION + BUTTONS */}
      <AnimatePresence>
        {!showLove && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex flex-col items-center"
          >
            <motion.h1
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-4xl font-bold text-pink-600 text-center"
            >
              Smridhi, Will you be my Valentine? 💗
            </motion.h1>

            <div className="mt-12 flex gap-10 justify-center relative h-[140px] items-center">

              {/* YES BUTTON */}
              <motion.button
                animate={{ scale: yesScale }}
                whileTap={{ scale: yesScale - 0.1 }}
                onClick={handleYes}
                className="bg-pink-500 text-white px-8 py-3 rounded-full text-lg z-10"
              >
                YES 💖
              </motion.button>

              {/* RUNNING NO BUTTON */}
              <motion.button
                animate={{ x: noPos.x, y: noPos.y }}
                onMouseEnter={moveNoButton}
                onTouchStart={moveNoButton}
                className="bg-gray-400 text-white px-6 py-3 rounded-full text-sm"
              >
                {noTexts[noIndex]}
              </motion.button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LOVE MESSAGE */}
      <AnimatePresence>
        {showLove && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center"
          >
            <motion.h2
              initial={{ y: 40 }}
              animate={{ y: 0 }}
              className="text-4xl font-bold text-pink-600"
            >
              I LOVE YOU SOOO MUCH 💖
            </motion.h2>

            <motion.h3
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-6xl mt-3 text-pink-500 font-bold"
            >
              SMRIDHIIII 😍
            </motion.h3>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-6 text-5xl"
            >
              💖 💕 💗 💞 💓 💘
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}
