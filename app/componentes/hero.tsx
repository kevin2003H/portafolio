"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-neutral-900 to-black text-white pt-28">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="text-center md:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight"
          >
            Hola, soy{" "}
            <span className="text-cyan-400">Kevin</span>{" "}
            <span className="text-fuchsia-500">Herrera</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-xl md:text-2xl text-gray-300 font-medium"
          >
            Desarrollador de Software | Full Stack Junior
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 text-gray-400 max-w-xl"
          >
            Apasionado por crear aplicaciones web modernas, funcionales y bien diseñadas.
            Me enfoco en escribir código limpio, escalable y en aprender nuevas tecnologías
            todos los días.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row items-center md:items-start gap-4"
          >
            <a
              href="#projects"
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-black font-semibold shadow-lg hover:opacity-90 transition"
            >
              Ver Proyectos
            </a>
            <a
              href="#contact"
              className="px-8 py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 transition"
            >
              Contáctame
            </a>
          </motion.div>
        </div>

        {/* Image Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center md:justify-end"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-cyan-400/30 shadow-2xl">
            {/* Reemplaza /me.jpg por tu foto en la carpeta public */}
            <Image
              src="/kevin-pic.jpg"
              alt="Kevin Herrera"
              fill
              className="object-cover"
              priority
            />
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full shadow-[0_0_60px_10px_rgba(34,211,238,0.35)]"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
