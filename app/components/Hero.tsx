"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap, Globe } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      {/* Radial Gradient Splash - Blue & Lime - Increased Opacity */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-[#2E5CFF] opacity-30 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-[#D0F224] opacity-20 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--background)_100%)]" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] mb-8">
            Impulsando la <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D0F224] to-[#2E5CFF] text-glow">
              Próxima Generación
            </span> <br />
            de Negocios Digitales.
          </h1>
          
          <p className="text-xl text-neutral-400 max-w-2xl mb-10 leading-relaxed">
            <strong className="text-white">Vintek</strong> desarrolla soluciones de <span className="text-[#D0F224]">IA de vanguardia</span>, <span className="text-[#2E5CFF]">ciberseguridad robusta</span> y software a medida. Innovación desde Barranquilla para el mundo.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#D0F224] text-black px-8 py-4 text-lg font-bold flex items-center gap-2 hover:bg-[#b8d91f] transition-colors cursor-pointer shadow-[0_0_20px_rgba(208,242,36,0.4)]"
            >
              Iniciar Proyecto <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-white/20 bg-white/5 backdrop-blur-sm px-8 py-4 text-lg font-bold text-white hover:bg-white/10 transition-colors cursor-pointer flex items-center gap-2"
            >
              <Globe className="w-5 h-5 text-[#2E5CFF]" /> Ver Servicios
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute right-0 top-1/3 -translate-y-1/2 w-1/3 h-full opacity-20 pointer-events-none hidden lg:block">
        <div className="w-full h-full bg-[repeating-linear-gradient(45deg,#2E5CFF_0px,#2E5CFF_1px,transparent_1px,transparent_20px)]" />
      </div>
    </section>
  );
};
