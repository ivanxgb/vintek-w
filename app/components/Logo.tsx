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
      {/* Left Outer Bar - Lime - Technical/Abstract */}
      <path
        d="M 10 10 L 30 10 L 50 75 L 30 75 Z"
        className="text-primary"
        fill="currentColor"
      />
      
      {/* Main V Body - White - Sharp & Aggressive */}
      <path
        d="M 40 10 L 60 10 L 53 35 L 75 10 L 95 10 L 50 100 L 40 10 Z"
        className="text-white group-hover:text-primary transition-colors"
        fill="currentColor"
      />
    </motion.svg>
  );
};
