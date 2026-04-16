"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden border-b-8 border-neo-black bg-[radial-gradient(circle_at_center,_#fff_0%,_#F4F4F0_100%)]">
      {/* Decorative background blocks */}
      <div className="absolute top-40 right-20 w-32 h-32 bg-neo-yellow border-4 border-neo-black rotate-12 -z-10 animate-fade-in [animation-delay:0.5s]" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-neo-pink border-4 border-neo-black rounded-full -rotate-6 -z-10 animate-fade-up [animation-delay:0.3s]" />
      <div className="absolute top-24 left-1/4 w-16 h-16 bg-neo-blue border-4 border-neo-black -rotate-12 -z-10 animate-slide-left [animation-delay:0.2s]" />

      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Area */}
        <motion.div 
          className="flex flex-col gap-6"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="inline-block self-start font-bold uppercase tracking-widest text-sm bg-neo-green border-2 border-neo-black px-4 py-2 shadow-neo-sm transform -rotate-2">
            🚀 New Arrival 2026
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9]">
            REDEFINE <br />
            <span className="text-neo-blue shadow-[4px_4px_0px_#111] bg-white border-4 border-neo-black px-4 py-2 mt-4 inline-block -rotate-1">YOUR</span> 
            <br /> <span className="text-neo-pink underline decoration-8 decoration-neo-yellow underline-offset-8">STYLE</span>.
          </h1>
          
          <p className="text-xl md:text-2xl font-medium max-w-lg mt-4 border-l-8 border-neo-black pl-6">
            Disrupt the ordinary. Express your true self with our bold new collection built for the modern era.
          </p>
          
          <div className="flex flex-wrap gap-4 mt-8">
            <button className="neo-button bg-neo-yellow text-xl flex items-center gap-3">
              SHOP NOW <ArrowRight className="stroke-[3]" />
            </button>
            <div className="flex items-center gap-2 bg-white border-4 border-neo-black px-6 py-3 shadow-neo">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-neo-yellow fill-neo-yellow stroke-neo-black stroke-[2]" size={24} />
                ))}
              </div>
              <span className="font-bold text-lg">4.9/5</span>
            </div>
          </div>
        </motion.div>

        {/* Image Area */}
        <motion.div 
          className="relative h-[600px] w-full"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
        >
          <div className="absolute inset-0 bg-neo-purple border-8 border-neo-black shadow-neo translate-x-4 translate-y-4 rounded-tl-[100px] rounded-br-[100px]"></div>
          <div 
            className="absolute inset-0 bg-white border-8 border-neo-black shadow-neo overflow-hidden rounded-tl-[100px] rounded-br-[100px] object-cover bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop')" }}
          >
            {/* Overlay element */}
            <div className="absolute bottom-8 right-8 bg-neo-yellow border-4 border-neo-black p-4 shadow-neo max-w-[200px] rotate-3 hover:rotate-0 transition-transform cursor-pointer">
              <span className="block font-bold text-lg leading-tight">SUMMER SALE IS LIVE!</span>
              <span className="block font-black text-3xl mt-2 line-through text-neo-red decoration-neo-black decoration-4">UP TO 50%</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
