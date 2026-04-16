"use client";

import { ShoppingCart, User, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CartDrawer } from "./CartDrawer";
import { ProfileModal } from "./ProfileModal";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-neo-bg/90 backdrop-blur-md border-b-4 border-neo-black py-4 shadow-neo" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-neo-yellow border-4 border-neo-black rotate-12 flex items-center justify-center font-bold text-lg leading-none">
            AK
          </div>
          <span className="text-2xl font-black uppercase tracking-tighter shadow-[2px_2px_0px_#111]">
            AK TECH
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-bold uppercase">
          {[
            { name: "Shop", href: "/#shop" }, 
            { name: "Collections", href: "/#collections" }, 
            { name: "About", href: "/about" }, 
            { name: "Contact", href: "/contact" }
          ].map((item) => (
            <a key={item.name} href={item.href} className="relative group">
              <span className="relative z-10 transition-transform group-hover:-translate-y-1 group-hover:-translate-x-1 inline-block text-neo-black">
                {item.name}
              </span>
              <span className="absolute inset-0 bg-neo-pink scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform z-0"></span>
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => setIsProfileOpen(true)}
            className="neo-box neo-box-hover w-12 h-12 flex items-center justify-center bg-neo-pink text-neo-black hover:bg-neo-yellow rounded-full"
          >
            <User size={24} className="stroke-[3]" />
          </button>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="neo-box neo-box-hover w-12 h-12 flex items-center justify-center bg-neo-yellow text-neo-black hover:bg-neo-pink rounded-full relative"
          >
            <ShoppingCart size={24} className="stroke-[3]" />
            <span className="absolute -top-2 -right-2 w-6 h-6 bg-neo-red border-2 border-neo-black rounded-full text-white text-xs font-bold flex items-center justify-center">
              3
            </span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden neo-box p-2 bg-neo-yellow"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-neo-bg border-b-4 border-neo-black overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-4 font-bold uppercase">
              {[
                { name: "Shop", href: "/#shop" }, 
                { name: "Collections", href: "/#collections" }, 
                { name: "About", href: "/about" }, 
                { name: "Contact", href: "/contact" }
              ].map((item) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-4 bg-white border-2 border-neo-black shadow-neo hover:bg-neo-yellow transition-colors"
                >
                  {item.name}
                </a>
              ))}
              <div className="flex gap-4 mt-4">
                <button 
                  onClick={() => { setIsProfileOpen(true); setIsMobileMenuOpen(false); }}
                  className="flex-1 bg-neo-pink border-2 border-neo-black p-4 shadow-neo font-bold flex justify-center items-center gap-2"
                >
                  <User size={20} /> PROFILE
                </button>
                <button 
                  onClick={() => { setIsCartOpen(true); setIsMobileMenuOpen(false); }}
                  className="flex-1 bg-neo-yellow border-2 border-neo-black p-4 shadow-neo font-bold flex justify-center items-center gap-2"
                >
                  <ShoppingCart size={20} /> CART (3)
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
    </motion.header>
  );
}
