"use client";

import { motion } from "framer-motion";

export function ContactSection() {
  return (
    <section id="contact" className="container mx-auto px-6 lg:px-12 py-24 border-b-8 border-neo-black">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center mb-16 relative"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-4 bg-neo-blue -z-10 -rotate-1 hidden md:block" />
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter bg-neo-yellow px-8 py-4 border-8 border-neo-black shadow-neo transform rotate-2">
          REACH OUT
        </h2>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto bg-white border-8 border-neo-black shadow-neo p-8"
      >
        <form className="flex flex-col gap-6" onSubmit={(e) => { e.preventDefault(); alert("Message sent!"); }}>
          <div className="flex flex-col gap-2">
            <label className="font-bold uppercase text-lg">Your Name</label>
            <input type="text" required className="border-4 border-neo-black px-4 py-3 font-bold focus:outline-none focus:bg-neo-yellow transition-colors" placeholder="JANE DOE" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-bold uppercase text-lg">Your Email</label>
            <input type="email" required className="border-4 border-neo-black px-4 py-3 font-bold focus:outline-none focus:bg-neo-yellow transition-colors" placeholder="JANE@EXAMPLE.COM" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-bold uppercase text-lg">Message</label>
            <textarea required rows={5} className="border-4 border-neo-black px-4 py-3 font-bold focus:outline-none focus:bg-neo-yellow transition-colors" placeholder="TELL US MORE..."></textarea>
          </div>
          <button type="submit" className="neo-button bg-neo-pink text-xl w-full mt-4">
            SEND MESSAGE
          </button>
        </form>
      </motion.div>
    </section>
  );
}
