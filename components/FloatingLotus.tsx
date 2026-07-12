"use client";

import { motion } from "framer-motion";
import { GiLotus } from "react-icons/gi";
import { useEffect, useState } from "react";

export default function FloatingLotus() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div
          key={i}
          className="fixed text-pink-300 opacity-20 pointer-events-none z-0"
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 100,
          }}
          animate={{
            y: -200,
            rotate: 360,
          }}
          transition={{
            duration: 15 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        >
          <GiLotus size={40} />
        </motion.div>
      ))}
    </>
  );
}