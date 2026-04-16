"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag } from "lucide-react";

export function CartDrawer({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-neo-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[500px] bg-neo-bg border-l-8 border-neo-black z-[70] shadow-[-8px_0_0_rgba(17,17,17,1)] flex flex-col"
          >
            <div className="p-6 border-b-8 border-neo-black bg-neo-yellow flex justify-between items-center">
              <h2 className="text-3xl font-black uppercase flex items-center gap-2">
                <ShoppingBag size={32} strokeWidth={3} /> Cart (3)
              </h2>
              <button 
                onClick={onClose}
                className="neo-box p-2 bg-white hover:bg-neo-red hover:text-white transition-colors"
              >
                <X size={24} strokeWidth={3} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex gap-4 p-4 border-4 border-neo-black bg-white shadow-neo">
                  <div className="w-24 h-24 bg-gray-200 border-4 border-neo-black shrink-0 bg-cover" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=200&auto=format&fit=crop')" }}></div>
                  <div className="flex flex-col flex-1 justify-between">
                    <div>
                      <h4 className="font-bold uppercase leading-tight line-clamp-1">AK TECH MAX RUNNER</h4>
                      <span className="text-gray-500 font-bold">Mens • Size: 10</span>
                    </div>
                    <div className="flex justify-between items-end">
                      <select className="border-4 border-neo-black font-bold p-1 bg-neo-yellow focus:outline-none cursor-pointer">
                        <option>1</option>
                        <option>2</option>
                        <option>3</option>
                      </select>
                      <span className="font-black text-xl bg-neo-green px-2 py-1 border-2 border-neo-black transform -rotate-2">
                        ₹12999
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 border-t-8 border-neo-black bg-white">
              <div className="flex justify-between items-center mb-6 text-2xl font-black uppercase">
                <span>Total</span>
                <span className="bg-neo-black text-neo-yellow px-4 py-2 transform rotate-1">₹38997</span>
              </div>
              <button onClick={() => { alert("Redirecting to checkout..."); onClose(); }} className="neo-button bg-neo-blue text-white w-full text-2xl">
                CHECKOUT SECURELY
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
