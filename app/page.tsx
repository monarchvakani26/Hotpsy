"use client";
import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import MenuCard from "@/components/MenuCard";
import OfferCard from "@/components/OfferCard";
import ReviewCard from "@/components/ReviewCard";
import Gallery from "@/components/Gallery";
import menuData from "@/data/menu.json";

export default function Home() {
  const coffeeItems = menuData.categories.find(c => c.id === "coffee")?.items.slice(0, 3) || [];
  const foodItems = menuData.categories.find(c => c.id === "food")?.items.slice(0, 3) || [];
  const previewItems = [...coffeeItems, ...foodItems].slice(0, 6);

  const reviews = [
    { id: "1", name: "Ananya S.", rating: 5, text: "Cozy place, amazing coffee. The vanilla latte was perfect!", time: "2 days ago" },
    { id: "2", name: "Rahul M.", rating: 5, text: "Vietnamese coffee is a must-try. Their pizza slices are huge and fresh.", time: "1 week ago" },
    { id: "3", name: "Priya K.", rating: 4, text: "Loved the aesthetic and the soft music. Great place to get work done.", time: "3 weeks ago" },
  ];

  return (
    <>
      <Hero />
      
      {/* About Highlights */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-foreground">Welcome to Hotpsy</h2>
            <p className="text-lg text-foreground/80 font-light mb-10 leading-relaxed">
              Discover a haven where premium coffee meets comfort food. We roast locally and brew with passion to give you the perfect cup every time. Whether it&apos;s a quick espresso or a relaxed afternoon with our signature Hotpsy Chocolate.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "⭐", text: "4.4 Rating" },
              { icon: "🌱", text: "Pure Veg" },
              { icon: "💺", text: "Indoor/Outdoor" },
              { icon: "💸", text: "₹300 for two" },
            ].map((badge, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-accent/20 dark:bg-neutral border border-border p-4 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-accent/30 transition-colors"
              >
                <span className="text-2xl">{badge.icon}</span>
                <span className="font-medium text-foreground text-sm">{badge.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section className="py-20 bg-accent/10 dark:bg-[#111111]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">Our Favorites</h2>
              <p className="text-foreground/70 font-light">Taste the Hotpsy magic.</p>
            </div>
            <a href="/menu" className="hidden md:inline-block text-primary hover:underline font-medium">View Full Menu &rarr;</a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {previewItems.map((item, i) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: i * 0.1 }}>
                <MenuCard item={item} />
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
             <a href="/menu" className="inline-block px-8 py-3 bg-primary text-white rounded-full font-medium shadow-md">View Full Menu</a>
          </div>
        </div>
      </section>

      {/* Offers */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8">
           <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-12 text-center">Exclusive Offers</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {menuData.offers.map((offer, i) => (
                <motion.div key={offer.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: i * 0.1 }}>
                  <OfferCard offer={offer} />
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-accent/10 dark:bg-[#111111]">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-12 text-center">Hotpsy Moments</h2>
          <Gallery />
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-12 text-center">What People Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <motion.div key={review.id} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.4, delay: i * 0.1 }}>
                <ReviewCard review={review} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
