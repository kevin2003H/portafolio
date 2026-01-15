"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Phone } from "lucide-react";
import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    emailjs
      .send(
        "service_ozowi8b",      // Service ID
        "template_67xi1eq",     // Template ID
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        "zZ5EeIq6fh01PiNcJ"     // Public Key
      )
      .then(
        () => {
          alert("Mensaje enviado correctamente 🚀");
          setFormData({ name: "", email: "", message: "" });
        },
        (error) => {
          console.error("EmailJS error:", error);
          alert("Error al enviar el mensaje 😢 Revisa EmailJS");
        }
      );
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-black via-neutral-900 to-black text-white">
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
            <span className="text-cyan-400">Contáctame</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            ¿Tienes una idea, proyecto o vacante? Me encantaría escucharte. Escríbeme y hablemos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-900/60 border border-white/10">
              <Mail className="text-cyan-400" />
              <div>
                <p className="text-sm text-gray-400">Email</p>
                <p className="font-medium">kev312her@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-900/60 border border-white/10">
              <Linkedin className="text-cyan-400" />
              <div>
                <p className="text-sm text-gray-400">LinkedIn</p>
                <p className="font-medium">linkedin.com/in/kevin-andrés-herrera-gallego</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-900/60 border border-white/10">
              <Github className="text-cyan-400" />
              <div>
                <p className="text-sm text-gray-400">GitHub</p>
                <p className="font-medium">github.com/kevin2003H</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-900/60 border border-white/10">
              <Phone className="text-cyan-400" />
              <div>
                <p className="text-sm text-gray-400">WhatsApp</p>
                <p className="font-medium">+57 322 800 4795</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-neutral-900/60 backdrop-blur border border-white/10 rounded-2xl p-6 space-y-4"
          >
            <div>
              <label className="block text-sm text-gray-400 mb-1">Nombre</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Tu nombre"
                className="w-full px-4 py-2 rounded-xl bg-black/60 border border-white/10 text-white focus:outline-none focus:border-cyan-400"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tu@email.com"
                className="w-full px-4 py-2 rounded-xl bg-black/60 border border-white/10 text-white focus:outline-none focus:border-cyan-400"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Mensaje</label>
              <textarea
                rows={4}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Cuéntame sobre tu proyecto..."
                className="w-full px-4 py-2 rounded-xl bg-black/60 border border-white/10 text-white focus:outline-none focus:border-cyan-400"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full mt-4 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-black font-semibold shadow-lg hover:opacity-90 transition"
            >
              Enviar Mensaje
            </button>
          </motion.form>

        </div>
      </div>
    </section>
  );
}
