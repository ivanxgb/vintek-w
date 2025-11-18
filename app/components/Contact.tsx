"use client";

import { motion } from "framer-motion";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 border-t border-neutral-800 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter">
              Let's Build <br />
              Something Great.
            </h2>
            <p className="text-neutral-400 text-xl mb-10">
              Ready to transform your business? Reach out to us for a consultation.
              Based in Barranquilla, available globally.
            </p>
            
            <div className="space-y-4 text-lg text-neutral-300">
              <p>Barranquilla, Colombia</p>
              <p>contact@vintek.com</p>
              <p>+57 (300) 123-4567</p>
            </div>
          </div>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-bold uppercase tracking-wider text-neutral-500">Name</label>
                <input
                  type="text"
                  id="name"
                  className="w-full bg-transparent border-b border-neutral-700 py-4 text-lg focus:border-white focus:outline-none transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-bold uppercase tracking-wider text-neutral-500">Email</label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-transparent border-b border-neutral-700 py-4 text-lg focus:border-white focus:outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-bold uppercase tracking-wider text-neutral-500">Message</label>
              <textarea
                id="message"
                rows={4}
                className="w-full bg-transparent border-b border-neutral-700 py-4 text-lg focus:border-white focus:outline-none transition-colors resize-none"
                placeholder="Tell us about your project..."
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-white text-black py-4 text-lg font-bold mt-8 hover:bg-neutral-200 transition-colors"
            >
              Send Message
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
};

