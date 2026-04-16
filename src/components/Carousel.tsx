"use client";

import { motion } from "framer-motion";

export function Carousel() {
  const images = [
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1529139574466-a303027c028b?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1550614000-4b95d466e87f?q=80&w=1200&auto=format&fit=crop"
  ];

  const duplicatedImages = [...images, ...images];

  return (
    <div className="w-full overflow-hidden bg-neo-black py-12 border-b-8 border-t-8 border-neo-black relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10vw] font-black pointer-events-none text-white/5 whitespace-nowrap z-0">
        TRENDING NOW
      </div>
      
      <div className="flex w-[200%] md:w-[200%] relative z-10 animate-marquee hover:[animation-play-state:paused] cursor-grab active:cursor-grabbing">
        {duplicatedImages.map((src, idx) => (
          <div key={idx} className="w-64 md:w-96 shrink-0 h-64 md:h-96 mx-4 relative overflow-hidden neo-box rounded-xl">
            <img 
              src={src} 
              alt={`Carousel Item ${idx}`}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-neo-yellow mix-blend-multiply opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
