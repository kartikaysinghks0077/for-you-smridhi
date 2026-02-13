import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FloatingHearts from "./components/FloatingHearts";
import MusicPlayer from "./components/MusicPlayer";
import MemoryGame from "./pages/MemoryGame";
import CoupleAnimation from "./components/CoupleAnimation";



import Intro from "./pages/Intro";
import Proposal from "./pages/Proposal";
import Memories from "./pages/Memories";
import Letter from "./pages/Letter";
import RoseDay from "./pages/RoseDay";
import ProposeDay from "./pages/ProposeDay";
import ChocolateDay from "./pages/ChocolateDay";
import TeddyDay from "./pages/TeddyDay";
import PromiseDay from "./pages/PromiseDay";
import HugDay from "./pages/HugDay";
import KissDay from "./pages/KissDay";
import ValentineFinal from "./pages/ValentineFinal";

export default function App() {
  const [page, setPage] = useState(0);
  const [musicStarted, setMusicStarted] = useState(false);

  const nextPage = () => {
    setMusicStarted(true);
    setPage(prev => prev + 1);
  };

  const pages = [
  <Intro next={nextPage} />,
  <Proposal next={nextPage} />,
  <Memories next={nextPage} />,
  <Letter next={nextPage} />,
  <MemoryGame next={nextPage} />,   // 🆕 GAME PAGE
  <RoseDay next={nextPage} />,
  <ProposeDay next={nextPage} />,
  <ChocolateDay next={nextPage} />,
  <TeddyDay next={nextPage} />,
  <PromiseDay next={nextPage} />,
  <HugDay next={nextPage} />,
  <KissDay next={nextPage} />,
  <ValentineFinal />
];

  return (
  <div className="h-screen flex items-center justify-center overflow-hidden">

    <MusicPlayer play={musicStarted} />
    <FloatingHearts />
    <CoupleAnimation page={page} />

    <AnimatePresence mode="wait">
      <motion.div
        key={page}
        initial={{ opacity: 0, x: 200 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -200 }}
        transition={{ duration: 0.6 }}
      >
        {pages[page]}
      </motion.div>
    </AnimatePresence>

  </div>
);

}
