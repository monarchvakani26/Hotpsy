import Link from "next/link";
import { Coffee, MapPin, Phone, Clock, MessageCircle, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-accent pt-16 pb-8 mt-auto">
      <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <Coffee className="w-8 h-8 text-primary" />
            <span className="text-2xl font-heading font-bold text-white">Hotpsy</span>
          </Link>
          <p className="text-accent/80 leading-relaxed font-light">
            Your cozy escape for coffee & conversations. Premium espresso, lattes, and comfort food in the heart of Mumbai.
          </p>
        </div>
        <div>
          <h3 className="font-heading font-semibold text-lg text-white mb-6">Quick Links</h3>
          <ul className="space-y-3 font-light text-accent/80">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/menu" className="hover:text-white transition-colors">Menu</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-heading font-semibold text-lg text-white mb-6">Visit Us</h3>
          <ul className="space-y-4 font-light text-accent/80">
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 shrink-0 text-primary" />
              <span>Kandivali West,<br />Mumbai, Maharashtra</span>
            </li>
            <li className="flex gap-3 items-center">
              <Phone className="w-5 h-5 shrink-0 text-primary" />
              <span>+91 7066883748</span>
            </li>
            <li className="flex gap-3">
              <Clock className="w-5 h-5 shrink-0 text-primary" />
              <span>Mon - Sun<br />10:30 AM – 11:30 PM</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-heading font-semibold text-lg text-white mb-6">Connect</h3>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 hover:bg-primary transition-colors text-white">
              <MessageCircle className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 hover:bg-primary transition-colors text-white">
              <Share2 className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 md:px-8 pt-8 border-t border-white/10 text-center text-accent/60 font-light text-sm">
        <p>&copy; {new Date().getFullYear()} Hotpsy Coffee. All rights reserved.</p>
      </div>
    </footer>
  );
}
