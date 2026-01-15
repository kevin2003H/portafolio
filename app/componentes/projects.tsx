"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "CRUD de estudiantes con cursos ",
    description:
      "Este proyecto es una aplicación CRUD en PHP, MySQL, jQuery y Bootstrap, que permite gestionar estudiantes y los cursos asociados a cada uno.",
    tech: ["php", "mysql", "bootstrap", "jquery"],
    github: "https://github.com/kevin2003H/crud-estudiantes-php",
    demo: "",
  },
  {
    title: "pagina web inmobiliaria",
    description:
       "Página web moderna para una inmobiliaria, diseñada para mostrar propiedades en venta y arriendo de forma clara, atractiva y fácil de navegar, con diseño responsivo, secciones destacadas y enfoque en la experiencia del usuario.",
    tech: ["javaScript", "React", "Tailwind CSS", "firebase"],
    github: "https://github.com/kevin2003H/inmobiliaria-",
    demo: "",
  },
  {
    title: "pokedex",
    description:
      "Aplicación web tipo Pokédex que consume la PokéAPI para mostrar información de Pokémon, incluyendo imágenes, tipos, habilidades y detalles, con búsqueda dinámica, diseño responsivo y una interfaz moderna e intuitiva.",
    tech: ["flutter", "Dart", ],
    github: "https://github.com/kevin2003H/pokedex_flutter",
    demo: "",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Mis <span className="text-cyan-400">Proyectos</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Algunos de los proyectos en los que he trabajado, combinando desarrollo web,
            aplicaciones de escritorio y automatización.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-neutral-900/60 backdrop-blur border border-white/10 rounded-2xl p-6 hover:border-cyan-400/40 transition"
            >
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{project.description}</p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex items-center gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition"
                >
                  <Github size={18} /> GitHub
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition"
                  >
                    <ExternalLink size={18} /> Demo
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
