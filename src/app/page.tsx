"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { Carousel } from "@/components/Carousel";
import { FiltersSidebar } from "@/components/FiltersSidebar";
import { ProductCard, LoadingSkeleton, Product } from "@/components/ProductCard";
import { motion, AnimatePresence } from "framer-motion";

import { PRODUCTS_DATA } from "@/lib/data";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading state
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = selectedCategory === "All" 
    ? PRODUCTS_DATA 
    : PRODUCTS_DATA.filter(p => p.category === selectedCategory);

  return (
    <main className="min-h-screen pt-4 border-x-8 border-neo-black mx-auto max-w-[1600px] bg-neo-bg">
      <Navbar />
      
      <div id="shop">
        <HeroSection />
      </div>

      <div id="collections">
        <Carousel />
      </div>

      <section className="container mx-auto px-6 lg:px-12 py-24 border-b-8 border-neo-black">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-16 relative"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-4 bg-neo-pink -z-10 -rotate-1 hidden md:block" />
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter bg-neo-yellow px-8 py-4 border-8 border-neo-black shadow-neo transform rotate-2">
            THE CATALOG
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-start mt-20 relative">
          <FiltersSidebar 
            selectedCategory={selectedCategory} 
            setSelectedCategory={setSelectedCategory} 
          />
          
          <div className="flex-1 w-full">
            {/* Active filters display */}
            <div className="flex items-center gap-4 mb-8">
              <span className="font-bold text-lg uppercase bg-white border-2 border-neo-black px-4 py-2 shadow-neo-sm">
                Showing: {selectedCategory} ({filteredProducts.length})
              </span>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <LoadingSkeleton key={i} />
                ))}
              </div>
            ) : (
              <motion.div 
                layout
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
              >
                <AnimatePresence>
                  {filteredProducts.map((product, idx) => (
                    <ProductCard key={product.id} product={product} index={idx} />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}

            {!loading && filteredProducts.length === 0 && (
              <div className="w-full flex justify-center items-center py-20 border-4 border-neo-black bg-white shadow-neo">
                <span className="font-bold text-2xl uppercase">No products found.</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neo-black py-16 text-white border-b-8 border-neo-black">
        <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6 text-neo-yellow">
              <div className="w-8 h-8 bg-neo-yellow border-4 border-neo-black text-neo-black rotate-12 flex items-center justify-center font-bold text-lg leading-none">
                AK
              </div>
              <span className="text-2xl font-black uppercase tracking-tighter">
                AK TECH
              </span>
            </div>
            <p className="font-medium">
              Disruptive fashion for the bold. Stand out from the crowd with our brutalist designs. Follow us on our journey to redefine style for couples, kids, and everyone in between.
            </p>
          </div>
          
          <div>
            <h4 className="font-black text-xl uppercase mb-6 text-neo-blue">Shop</h4>
            <ul className="space-y-4 font-bold">
              <li><a href="#shop" className="hover:text-neo-pink transition-colors">New Arrivals</a></li>
              <li><a href="#collections" className="hover:text-neo-pink transition-colors">Mens & Womens</a></li>
              <li><a href="#collections" className="hover:text-neo-pink transition-colors">Kids Wear</a></li>
              <li><a href="#collections" className="hover:text-neo-pink transition-colors">Wedding & Couples</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-black text-xl uppercase mb-6 text-neo-green">Support</h4>
            <ul className="space-y-4 font-bold">
              <li><button onClick={() => alert('Support portal coming soon!')} className="hover:text-neo-yellow transition-colors uppercase">FAQ</button></li>
              <li><button onClick={() => alert('Shipping details coming soon!')} className="hover:text-neo-yellow transition-colors uppercase">Shipping</button></li>
              <li><button onClick={() => alert('Returns policy coming soon!')} className="hover:text-neo-yellow transition-colors uppercase">Returns</button></li>
              <li><a href="/contact" className="hover:text-neo-yellow transition-colors uppercase">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-black text-xl uppercase mb-6 text-neo-pink">Newsletter</h4>
            <div className="flex bg-white p-1 border-4 border-neo-blue">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="bg-transparent px-4 py-2 font-bold w-full text-neo-black focus:outline-none placeholder-gray-500"
              />
              <button onClick={() => alert('Subscribed!')} className="bg-neo-yellow text-neo-black px-4 py-2 font-black uppercase hover:bg-neo-pink transition-colors">
                JOIN
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-16 text-center font-black uppercase border-t-4 border-white/20 pt-8 tracking-widest text-sm text-gray-400">
          © 2026 AK TECH INC. BRUTALLY DESIGNED.
        </div>
      </footer>
    </main>
  );
}
