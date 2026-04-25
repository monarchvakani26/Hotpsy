"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Coffee } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "bg-background/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"}`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group">
          <Coffee className={`w-8 h-8 transition-colors duration-300 ${isScrolled ? "text-primary" : "text-primary md:text-white"}`} />
          <span className={`text-2xl font-heading font-bold transition-colors duration-300 ${isScrolled ? "text-foreground" : "text-foreground md:text-white"}`}>
            Hotpsy
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {["Home", "Menu", "About", "Contact"].map((item) => (
            <Link key={item} href={item === "Home" ? "/" : `/${item.toLowerCase()}`} className={`font-medium hover:text-primary transition-colors ${isScrolled ? "text-foreground" : "text-white/90"}`}>
              {item}
            </Link>
          ))}
          <button className="bg-primary text-white px-6 py-2 rounded-full hover:bg-primary/90 transition-transform hover:scale-105 active:scale-95 font-medium shadow-md shadow-primary/20">
            Order Now
          </button>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 rounded-md">
          {mobileMenuOpen ? <X className={isScrolled ? "text-foreground" : "text-foreground"} /> : <Menu className={isScrolled ? "text-foreground" : "text-foreground"} />}
        </button>
      </div>
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border shadow-lg">
          <div className="flex flex-col p-4 space-y-4">
             {["Home", "Menu", "About", "Contact"].map((item) => (
              <Link key={item} href={item === "Home" ? "/" : `/${item.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} className="text-foreground hover:text-primary transition-colors font-medium">
                {item}
              </Link>
            ))}
            <button className="bg-primary text-white px-6 py-2 rounded-full w-full">Order Now</button>
          </div>
        </div>
      )}
    </nav>
  );
}
