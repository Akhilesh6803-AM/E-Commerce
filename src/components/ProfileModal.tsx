"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, User, LogOut, Settings, Package, Heart } from "lucide-react";

export function ProfileModal({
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
            className="fixed inset-0 bg-neo-black/60 backdrop-blur-sm z-[80]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{ transform: "translate(-50%, -50%)" }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] md:w-[600px] bg-white border-8 border-neo-black shadow-[16px_16px_0px_0px_rgba(17,17,17,1)] z-[90] flex flex-col max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b-8 border-neo-black bg-neo-pink flex justify-between items-center sticky top-0 z-10">
              <h2 className="text-3xl font-black uppercase flex items-center gap-3">
                <User size={32} strokeWidth={3} /> MEMBER
              </h2>
              <button 
                onClick={onClose}
                className="neo-box p-2 bg-white hover:bg-neo-red hover:text-white transition-colors"
              >
                <X size={24} strokeWidth={3} />
              </button>
            </div>

            <div className="p-8 flex flex-col md:flex-row gap-8 items-center bg-neo-bg border-b-8 border-neo-black">
              <div className="w-32 h-32 rounded-full border-8 border-neo-black bg-neo-yellow overflow-hidden shadow-neo flex-shrink-0">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop" alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-4xl font-black uppercase tracking-tighter mb-2">JANE DOE</h3>
                <p className="font-bold text-gray-500 mb-4 tracking-wider">JANE.DOE@AKTECH.COM</p>
                <span className="bg-neo-green font-bold text-neo-black px-3 py-1 border-2 border-neo-black shadow-neo-sm transform -rotate-2 inline-block">
                  VIP MEMBER
                </span>
              </div>
            </div>

            <div className="p-4 bg-white grid grid-cols-2 gap-4">
              <button 
                className="neo-box p-6 bg-white hover:bg-neo-yellow flex flex-col items-center gap-3 justify-center text-center"
                onClick={() => { alert("Viewing Orders"); onClose(); }}
              >
                <Package size={32} strokeWidth={2} />
                <span className="font-bold uppercase">My Orders</span>
              </button>
              
              <button 
                className="neo-box p-6 bg-white hover:bg-neo-pink flex flex-col items-center gap-3 justify-center text-center"
                onClick={() => { alert("Viewing Wishlist"); onClose(); }}
              >
                <Heart size={32} strokeWidth={2} />
                <span className="font-bold uppercase">Wishlist (12)</span>
              </button>
              
              <button 
                className="neo-box p-6 bg-white hover:bg-neo-blue flex flex-col items-center gap-3 justify-center text-center"
                onClick={() => { alert("Viewing Settings"); onClose(); }}
              >
                <Settings size={32} strokeWidth={2} />
                <span className="font-bold uppercase">Settings</span>
              </button>
              
              <button 
                className="neo-box p-6 bg-white hover:bg-neo-red hover:text-white flex flex-col items-center gap-3 justify-center text-center"
                onClick={() => { alert("Logged out securely!"); onClose(); }}
              >
                <LogOut size={32} strokeWidth={2} />
                <span className="font-bold uppercase">Log out</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
