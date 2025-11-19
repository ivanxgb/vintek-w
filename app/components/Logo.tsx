"use client";

import { motion } from "framer-motion";

export const Logo = ({ className }: { className?: string }) => {
  return (
    <motion.svg
      viewBox="0 0 100 100"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Left Blade - Thick, Primary Color */}
      <path
        d="M 15 15 L 50 100 L 40 15 Z"
        className="text-primary"
        fill="currentColor"
      />
      
      {/* Right Blade - Sharp, White */}
      <path
        d="M 85 15 L 50 100 L 60 15 Z"
        className="text-white group-hover:text-primary transition-colors"
        fill="currentColor"
      />
    </motion.svg>
  );
};
