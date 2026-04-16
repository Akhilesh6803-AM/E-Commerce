"use client";

import { ShoppingBag, Star } from "lucide-react";
import { motion } from "framer-motion";

export interface Product {
  id: number;
  title: string;
  price: number;
  rating: number;
  category: string;
  image: string;
}

export function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col bg-white border-4 border-neo-black shadow-neo hover:shadow-neo-hover transition-all duration-300 hover:-translate-y-2 hover:-translate-x-2"
    >
      <div className="relative aspect-[4/5] overflow-hidden border-b-4 border-neo-black bg-neo-bg">
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-neo-yellow px-3 py-1 font-bold border-2 border-neo-black text-sm uppercase">
            {product.category}
          </span>
        </div>
        
        <img 
          src={product.image} 
          alt={product.title} 
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 object-center"
        />
        
        {/* Overlay effect */}
        <div className="absolute inset-0 bg-neo-pink mix-blend-multiply opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow justify-between gap-4">
        <div>
          <div className="flex justify-between items-start gap-2 mb-2">
            <h3 className="font-bold text-xl uppercase leading-tight line-clamp-2">{product.title}</h3>
            <span className="font-black text-2xl bg-neo-green px-2 py-1 border-2 border-neo-black transform rotate-2">
              ₹{product.price}
            </span>
          </div>
          
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={i < Math.floor(product.rating) ? "text-neo-yellow fill-neo-yellow" : "text-gray-300 fill-gray-300"} 
                strokeWidth={2} 
                size={16} 
              />
            ))}
            <span className="text-sm font-bold ml-2 bg-neo-black text-white px-2 py-0.5 rounded-full">{product.rating}</span>
          </div>
        </div>
        
        <button className="neo-button bg-neo-blue text-white w-full flex justify-center items-center gap-2 group-hover:bg-neo-yellow group-hover:text-neo-black transition-colors">
          <ShoppingBag size={20} className="stroke-[3]" /> ADD TO CART
        </button>
      </div>
    </motion.div>
  );
}

export function LoadingSkeleton() {
  return (
    <div className="flex flex-col bg-white border-4 border-neo-black shadow-neo h-full">
      <div className="relative aspect-[4/5] bg-gray-200 border-b-4 border-neo-black animate-pulse"></div>
      <div className="p-6 flex flex-col justify-between gap-4 h-full">
        <div className="space-y-3">
          <div className="h-6 bg-gray-200 rounded animate-pulse w-3/4"></div>
          <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2"></div>
        </div>
        <div className="h-12 bg-gray-300 rounded animate-pulse w-full mt-4"></div>
      </div>
    </div>
  );
}
