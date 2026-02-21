"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 border-t border-white/10 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter">
              Construyamos <br />
              <span className="text-secondary">Algo Grandioso.</span>
            </h2>
            <p className="text-neutral-400 text-xl mb-10">
              ¿Listo para transformar tu negocio? Contáctanos para una consultoría.
              Desde Barranquilla, disponibles globalmente.
            </p>
            
            <div className="space-y-4 text-lg text-neutral-300">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <p>Barranquilla, Colombia</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-secondary rounded-full" />
                <a href="mailto:team@vintek.io" className="hover:text-secondary transition-colors">team@vintek.io</a>
              </div>
              <div className="flex items-center gap-3">
                 <div className="w-2 h-2 bg-accent rounded-full" />
                <a href="https://wa.me/573207491439" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">+57 320 749 1439</a>
              </div>
            </div>
          </div>

          <form className="space-y-6 bg-white/5 p-8 border border-white/10 rounded-2xl">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-bold uppercase tracking-wider text-neutral-500">Nombre</label>
                <input
                  type="text"
                  id="name"
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-lg focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="Juan Pérez"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-bold uppercase tracking-wider text-neutral-500">Email</label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-lg focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="juan@ejemplo.com"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-bold uppercase tracking-wider text-neutral-500">Mensaje</label>
              <textarea
                id="message"
                rows={4}
                className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-lg focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors resize-none"
                placeholder="Cuéntanos sobre tu proyecto..."
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-white text-black py-4 text-lg font-bold rounded-lg hover:bg-primary transition-colors cursor-pointer flex items-center justify-center gap-2 group"
            >
              Enviar Mensaje <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
};
