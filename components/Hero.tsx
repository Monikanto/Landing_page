"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="text-center py-40 px-6 overflow-hidden">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-7xl font-extrabold"
      >
        Build Stunning{" "}
        <span className="text-purple-500">Next.js</span> Apps
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mt-6 text-gray-400 max-w-2xl mx-auto"
      >
        Modern landing page with Next.js
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-10 flex justify-center gap-4"
      >
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="bg-purple-600 px-6 py-3 rounded-xl font-semibold"
        >
          Get Started
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="border border-gray-600 px-6 py-3 rounded-xl"
        >
          Learn More
        </motion.button>
      </motion.div>
    </section>
  );
}
