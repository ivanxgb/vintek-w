"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      
      {/* Radial Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--background)_100%)]" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] mb-8">
            Powering the <br />
            <span className="text-neutral-500">Next Generation</span> <br />
            of Digital Business.
          </h1>
          
          <p className="text-xl text-neutral-400 max-w-2xl mb-10 leading-relaxed">
            Vintek delivers cutting-edge AI solutions, robust cybersecurity, and custom software tailored for ambitious companies. Based in Barranquilla, serving the world.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black px-8 py-4 text-lg font-bold flex items-center gap-2 hover:bg-neutral-200 transition-colors"
            >
              Start Building <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-neutral-700 px-8 py-4 text-lg font-bold text-white hover:bg-neutral-900 transition-colors"
            >
              View Services
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute right-0 top-1/3 -translate-y-1/2 w-1/3 h-full opacity-30 pointer-events-none hidden lg:block">
        <div className="w-full h-full bg-[repeating-linear-gradient(45deg,#222_0px,#222_1px,transparent_1px,transparent_10px)]" />
      </div>
    </section>
  );
};

