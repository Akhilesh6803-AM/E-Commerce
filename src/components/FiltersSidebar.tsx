"use client";

import { motion } from "framer-motion";
import { Filter, ChevronDown, Check } from "lucide-react";
import { useState } from "react";

const CATEGORIES = ["All", "Mens", "Womens", "Kids", "Shoes", "Wedding", "Couples", "Apparel", "Accessories", "Limited Edition"];
const PRICE_RANGES = ["All Prices", "Under ₹500", "₹500 - ₹1000", "₹1000 - ₹2000", "Over ₹2000"];
const RATINGS = [4, 3, 2, 1];

export function FiltersSidebar({
  selectedCategory,
  setSelectedCategory,
}: {
  selectedCategory: string;
  setSelectedCategory: (c: string) => void;
}) {
  const [openSections, setOpenSections] = useState({
    categories: true,
    price: true,
    rating: true,
    availability: true,
  });

  const [selectedPrice, setSelectedPrice] = useState("All Prices");
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [inStockOnly, setInStockOnly] = useState(false);

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <motion.aside 
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-full lg:w-64 flex-shrink-0"
    >
      <div className="sticky top-28 neo-box bg-neo-yellow p-6 border-4 border-neo-black">
        <div className="flex items-center gap-3 mb-8 border-b-4 border-neo-black pb-4">
          <Filter size={24} className="stroke-[3]" />
          <h2 className="text-2xl font-black uppercase tracking-widest">Filters</h2>
        </div>
        
        {/* Categories */}
        <div className="mb-8">
          <button 
            className="flex items-center justify-between w-full font-bold text-xl uppercase mb-4"
            onClick={() => toggleSection('categories')}
          >
            Categories
            <ChevronDown className={`transition-transform duration-300 stroke-[3] ${openSections.categories ? 'rotate-180' : ''}`} />
          </button>
          
          <motion.div 
            initial={false}
            animate={{ height: openSections.categories ? 'auto' : 0, opacity: openSections.categories ? 1 : 0 }}
            className="overflow-hidden flex flex-col gap-2"
          >
            {CATEGORIES.map(category => (
              <label key={category} className="flex items-center gap-3 cursor-pointer group">
                <div className={`w-6 h-6 border-2 border-neo-black flex items-center justify-center transition-colors ${selectedCategory === category ? 'bg-neo-pink' : 'bg-white group-hover:bg-gray-200'}`}>
                  {selectedCategory === category && <Check size={16} strokeWidth={4} className="text-neo-black" />}
                </div>
                <input 
                  type="radio" 
                  name="category" 
                  checked={selectedCategory === category}
                  onChange={() => setSelectedCategory(category)}
                  className="hidden" 
                />
                <span className={`font-bold uppercase ${selectedCategory === category ? 'text-neo-black translate-x-1 transition-transform' : 'text-gray-700'}`}>
                  {category}
                </span>
              </label>
            ))}
          </motion.div>
        </div>

        {/* Price Ranger */}
        <div className="mb-8 border-t-4 border-neo-black pt-6 text-white text-neo-black">
          <button 
            className="flex items-center justify-between w-full font-bold text-xl uppercase mb-4"
            onClick={() => toggleSection('price')}
          >
            Price
            <ChevronDown className={`transition-transform duration-300 stroke-[3] ${openSections.price ? 'rotate-180' : ''}`} />
          </button>
          
          <motion.div 
            initial={false}
            animate={{ height: openSections.price ? 'auto' : 0, opacity: openSections.price ? 1 : 0 }}
            className="overflow-hidden flex flex-col gap-2"
          >
            {PRICE_RANGES.map(price => (
              <label key={price} className="flex items-center gap-3 cursor-pointer group">
                <div className={`w-6 h-6 border-2 border-neo-black rounded-full flex items-center justify-center transition-colors ${selectedPrice === price ? 'bg-neo-blue' : 'bg-white group-hover:bg-gray-200'}`}>
                  {selectedPrice === price && <div className="w-2 h-2 rounded-full bg-neo-black" />}
                </div>
                <input 
                  type="radio" 
                  name="price" 
                  checked={selectedPrice === price}
                  onChange={() => setSelectedPrice(price)}
                  className="hidden" 
                />
                <span className={`font-bold uppercase ${selectedPrice === price ? 'text-neo-black translate-x-1 transition-transform' : 'text-gray-700'}`}>
                  {price}
                </span>
              </label>
            ))}
          </motion.div>
        </div>
        
        {/* Rating Filter */}
        <div className="border-t-4 border-neo-black pt-6 mb-8">
          <button 
            className="flex items-center justify-between w-full font-bold text-xl uppercase mb-4"
            onClick={() => toggleSection('rating')}
          >
            Rating
            <ChevronDown className={`transition-transform duration-300 stroke-[3] ${openSections.rating ? 'rotate-180' : ''}`} />
          </button>
          
          <motion.div 
            initial={false}
            animate={{ height: openSections.rating ? 'auto' : 0, opacity: openSections.rating ? 1 : 0 }}
            className="overflow-hidden flex flex-col gap-3"
          >
            {RATINGS.map(rating => (
              <button 
                key={rating}
                onClick={() => setSelectedRating(selectedRating === rating ? null : rating)}
                className={`flex items-center gap-2 border-2 border-neo-black px-3 py-2 font-bold transition-transform ${selectedRating === rating ? 'bg-neo-green translate-x-2' : 'bg-white hover:-translate-y-1 hover:shadow-neo-sm'}`}
              >
                <span>{rating} & Up</span>
              </button>
            ))}
          </motion.div>
        </div>

        {/* Availability Filter */}
        <div className="border-t-4 border-neo-black pt-6">
          <button 
            className="flex items-center justify-between w-full font-bold text-xl uppercase mb-4"
            onClick={() => toggleSection('availability')}
          >
            Availability
            <ChevronDown className={`transition-transform duration-300 stroke-[3] ${openSections.availability ? 'rotate-180' : ''}`} />
          </button>
          
          <motion.div 
            initial={false}
            animate={{ height: openSections.availability ? 'auto' : 0, opacity: openSections.availability ? 1 : 0 }}
            className="overflow-hidden flex flex-col gap-3"
          >
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-6 h-6 border-2 border-neo-black flex items-center justify-center transition-colors ${inStockOnly ? 'bg-neo-pink' : 'bg-white group-hover:bg-gray-200'}`}>
                {inStockOnly && <Check size={16} strokeWidth={4} className="text-neo-black" />}
              </div>
              <input 
                type="checkbox" 
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="hidden" 
              />
              <span className={`font-bold uppercase ${inStockOnly ? 'text-neo-black translate-x-1 transition-transform' : 'text-gray-700'}`}>
                In Stock Only
              </span>
            </label>
          </motion.div>
        </div>

      </div>
    </motion.aside>
  );
}
