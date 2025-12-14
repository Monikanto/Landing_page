"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="min-h-screen pt-40 px-6 flex justify-center">
      <div className="max-w-md w-full bg-gray-900 p-8 rounded-2xl">
        <h1 className="text-4xl font-bold mb-6 text-center">
          Contact Us
        </h1>

        {submitted ? (
          <p className="text-green-400 text-center">
            ✅ Message sent successfully!
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              required
              className="w-full p-3 rounded bg-black border border-gray-700"
            />
            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full p-3 rounded bg-black border border-gray-700"
            />
            <textarea
              placeholder="Your Message"
              required
              className="w-full p-3 rounded bg-black border border-gray-700 h-32"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-purple-600 py-3 rounded-lg font-semibold
              hover:bg-purple-700 transition"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
``