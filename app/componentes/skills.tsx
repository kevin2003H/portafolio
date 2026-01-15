"use client";

import { motion } from "framer-motion";

const skills = [
  {
    category: "Frontend",
    items: [
      { name: "HTML", level: 80 },
      { name: "CSS", level: 75 },
      { name: "JavaScript", level: 75 },
      { name: "React", level: 70 },
      { name: "Angular", level: 50 },
      { name: "TypeScript", level: 55 },
    ],
  },
  {
    category: "Backend & Bases de Datos",
    items: [
      { name: "MySQL", level: 60 },
      { name: "SQL Server", level: 65 },
      { name: "MongoDB", level: 50 },
    ],
  },
  {
    category: "Lenguajes",
    items: [
      { name: "Python", level: 30 },
      { name: "Java", level: 30 },
      { name: "C#", level: 65 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-black text-white">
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
            Mis <span className="text-cyan-400">Habilidades</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Tecnologías que manejo a nivel junior, con bases sólidas y en constante aprendizaje.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((group, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-neutral-900/60 backdrop-blur border border-white/10 rounded-2xl p-6"
            >
              <h3 className="text-xl font-semibold mb-6 text-fuchsia-400">
                {group.category}
              </h3>

              <div className="space-y-4">
                {group.items.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-300">{skill.name}</span>
                      <span className="text-sm text-gray-400">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-400 to-fuchsia-500"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
