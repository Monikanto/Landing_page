"use client";

import { motion } from "framer-motion";

const features = [
  { title: "Fast", desc: "Lightning fast performance" },
  { title: "Modern", desc: "Clean & modern UI" },
  { title: "SEO", desc: "Search engine optimized" },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-24 px-10 grid md:grid-cols-3 gap-8"
    >
      {features.map((f, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.2 }}
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-gray-900 to-gray-800
          p-8 rounded-2xl cursor-pointer shadow-lg"
        >
          <h3 className="text-xl font-semibold mb-3">{f.title}</h3>
          <p className="text-gray-400">{f.desc}</p>
        </motion.div>
      ))}
    </section>
  );
}
