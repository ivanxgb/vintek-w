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
      <defs>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Left Organic Blade - Primary Color */}
      <path
        d="M 20 10 C 5 35, 25 80, 50 95 C 42 70, 35 50, 45 25 Z"
        className="text-primary drop-shadow-[0_0_8px_rgba(208,242,36,0.6)]"
        fill="currentColor"
      />
      
      {/* Right Organic Blade - White */}
      <path
        d="M 80 10 C 95 35, 75 80, 50 95 C 58 70, 65 50, 55 25 Z"
        className="text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.4)] group-hover:text-primary transition-colors"
        fill="currentColor"
      />
    </motion.svg>
  );
};
