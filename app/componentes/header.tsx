"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/60 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold tracking-wide">
          <span className="text-cyan-400">Kevin</span>{" "}
          <span className="text-fuchsia-500">Herrera</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link
            href="#about"
            className="text-gray-300 hover:text-cyan-400 transition-colors"
          >
            Sobre mí
          </Link>
          <Link
            href="#projects"
            className="text-gray-300 hover:text-cyan-400 transition-colors"
          >
            Proyectos
          </Link>
          <Link
            href="#contact"
            className="text-gray-300 hover:text-cyan-400 transition-colors"
          >
            Contacto
          </Link>
        </nav>

        {/* CTA Button */}
        <a
          href="#contact"
          className="hidden md:inline-block px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-black font-semibold shadow-lg hover:opacity-90 transition"
        >
          Hablemos
        </a>
      </div>
    </motion.header>
  );
}
