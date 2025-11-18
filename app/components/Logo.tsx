"use client";

import { motion } from "framer-motion";

export const Logo = ({ className }: { className?: string }) => {
  return (
    <motion.svg
      viewBox="0 0 100 100"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Abstract V Shape */}
      <path
        d="M20 20 C 20 20, 40 80, 50 80 C 60 80, 80 20, 80 20 C 80 20, 65 20, 65 20 C 65 20, 55 60, 50 60 C 45 60, 35 20, 35 20 Z"
        fill="currentColor"
      />
      <path
        d="M50 90 C 30 90, 10 30, 10 10 L 25 10 C 25 10, 40 50, 50 50 C 60 50, 75 10, 75 10 L 90 10 C 90 10, 70 90, 50 90 Z"
        fill="currentColor"
        opacity="0.5"
      />
    </motion.svg>
  );
};

