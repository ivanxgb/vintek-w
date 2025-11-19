"use client";

import { Logo } from "./Logo";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 text-primary group-hover:text-white transition-colors">
            <Logo />
          </div>
          <span className="font-bold text-xl tracking-tighter">VINTEK</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-400">
          <Link href="#services" className="hover:text-white transition-colors">
            Servicios
          </Link>
          <Link href="#features" className="hover:text-white transition-colors">
            Nosotros
          </Link>
          <Link href="#contact" className="hover:text-white transition-colors">
            Contacto
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-medium text-neutral-400 hover:text-white transition-colors hidden sm:block"
          >
            Iniciar Sesión
          </Link>
          <Link
            href="#contact"
            className="bg-white text-black px-4 py-2 text-sm font-bold rounded-none hover:bg-primary hover:text-black transition-colors"
          >
            Empezar
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};
