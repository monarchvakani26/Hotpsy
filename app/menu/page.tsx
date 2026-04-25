"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MenuCard from "@/components/MenuCard";
import menuData from "@/data/menu.json";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [{ id: "all", name: "All Items" }, ...menuData.categories];
  
  const displayedItems = activeCategory === "all" 
    ? menuData.categories.flatMap(c => c.items)
    : menuData.categories.find(c => c.id === activeCategory)?.items || [];

  return (
    <div className="pt-32 pb-20 min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-8 text-center max-w-2xl mb-12">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
          Our Menu
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-foreground/70 text-lg font-light">
          Crafted with passion, roasted to perfection. Explore our range of coffees and comfort food.
        </motion.p>
      </div>

      {/* Sticky Tabs */}
      <div className="sticky top-[72px] z-40 bg-background/80 backdrop-blur-md border-b border-border py-4 mb-12">
        <div className="container mx-auto px-4 flex gap-4 overflow-x-auto no-scrollbar justify-center">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2 rounded-full whitespace-nowrap font-medium transition-colors ${
                activeCategory === cat.id 
                  ? "bg-primary text-white shadow-md shadow-primary/20" 
                  : "bg-accent/20 dark:bg-neutral border border-transparent dark:border-border text-foreground hover:bg-accent/40 text-sm md:text-base"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 min-h-[50vh]">
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence>
            {displayedItems.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <MenuCard item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
