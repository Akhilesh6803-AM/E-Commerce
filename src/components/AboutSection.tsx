"use client";

import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section id="about" className="container mx-auto px-6 lg:px-12 py-24 border-b-8 border-neo-black">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center mb-16 relative"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-4 bg-neo-green -z-10 rotate-1 hidden md:block" />
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter bg-white px-8 py-4 border-8 border-neo-black shadow-neo transform -rotate-2">
          ABOUT AK TECH
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-neo-yellow p-8 border-4 border-neo-black shadow-neo transform rotate-1"
        >
          <h3 className="text-3xl font-black mb-4 uppercase">About Us</h3>
          <p className="text-lg font-medium mb-4">
            We are a modern e-commerce platform focused on delivering high-quality products with a bold and seamless shopping experience. Our mission is to make online shopping simple, fast, and enjoyable for everyone. We carefully curate our products to ensure quality, affordability, and style.
          </p>
          <p className="text-lg font-medium mb-4">
            With a user-friendly interface, smooth browsing, and secure checkout, we aim to provide a hassle-free shopping journey. Whether you&apos;re looking for the latest trends or everyday essentials, we bring everything together in one place.
          </p>
          <p className="text-lg font-medium">
            We believe in innovation, transparency, and customer satisfaction. Your trust drives us to continuously improve and deliver the best shopping experience.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative h-[400px] w-full"
        >
          <div className="absolute inset-0 bg-neo-pink border-8 border-neo-black shadow-neo translate-x-4 translate-y-4"></div>
          <div className="absolute inset-0 border-8 border-neo-black bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop')" }}></div>
        </motion.div>
      </div>
    </section>
  );
}
