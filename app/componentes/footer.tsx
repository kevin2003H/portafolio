"use client";

import { Github, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left */}
          <div className="text-center md:text-left">
            <p className="text-lg font-semibold">
              <span className="text-cyan-400">Kevin</span>{" "}
              <span className="text-fuchsia-500">Herrera</span>
            </p>
            <p className="text-sm text-gray-400">
              Desarrollador de Software | Full Stack Junior
            </p>
          </div>

          {/* Center */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/kevin2003H/kevin2003H"
              target="_blank"
              className="text-gray-400 hover:text-cyan-400 transition"
            >
              <Github />
            </a>
            <a
              href="https://www.linkedin.com/in/kevin-andr%C3%A9s-herrera-gallego-5409342a3/"
              target="_blank"
              className="text-gray-400 hover:text-cyan-400 transition"
            >
              <Linkedin />
            </a>
            <a
              href="mailto:kev312@gmail.com"
              className="text-gray-400 hover:text-cyan-400 transition"
            >
              <Mail />
            </a>
          </div>

          {/* Right */}
          <div className="text-sm text-gray-500 text-center md:text-right">
            <p>© {new Date().getFullYear()} Kevin Herrera. Todos los derechos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
