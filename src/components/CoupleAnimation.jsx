import { motion } from "framer-motion";

export default function CoupleAnimation({ page }) {
  // couple moves from right to left slowly across pages
  const xPosition = Math.max(0, 140 - page * 12);

  const finalPage = page >= 11; // last page hearts

  return (
    <div className="fixed top-5 right-5 z-50 pointer-events-none">
      <div className="relative w-[170px] h-[120px]">

        {/* Couple sticker moving closer */}
        <motion.img
          src="/couple.png"
          className="absolute w-40 drop-shadow-xl"
          animate={{ x: -xPosition }}
          transition={{ duration: 0.8 }}
        />

        {/* Hearts on final page */}
        {finalPage && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute left-6 -top-2 text-3xl"
          >
            💖💞💖
          </motion.div>
        )}

      </div>
    </div>
  );
}
