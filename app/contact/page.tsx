import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-20 min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">Get in Touch</h1>
          <p className="text-foreground/70 text-lg font-light">We&apos;d love to hear from you. Drop us a message or visit us.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <div className="bg-white dark:bg-neutral p-8 rounded-3xl border border-border shadow-md">
            <h2 className="text-2xl font-heading font-bold mb-6">Send a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">First Name</label>
                  <input type="text" className="w-full bg-accent/10 border-border border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all dark:bg-[#111111]" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Last Name</label>
                  <input type="text" className="w-full bg-accent/10 border-border border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all dark:bg-[#111111]" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email</label>
                <input type="email" className="w-full bg-accent/10 border-border border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all dark:bg-[#111111]" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Message</label>
                <textarea rows={4} className="w-full bg-accent/10 border-border border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none dark:bg-[#111111]" placeholder="Your message..."></textarea>
              </div>
              <button type="submit" className="w-full bg-primary text-white py-4 rounded-xl font-medium text-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]">
                Send Message
              </button>
            </form>
          </div>

          {/* Info & Map */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-accent/20 dark:bg-neutral p-6 rounded-2xl border border-border">
                <MapPin className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-heading font-semibold mb-2">Location</h3>
                <p className="text-foreground/70 font-light text-sm">Shop 1, Near Station<br />Kandivali West, Mumbai 400067</p>
              </div>
              <div className="bg-accent/20 dark:bg-neutral p-6 rounded-2xl border border-border">
                <Phone className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-heading font-semibold mb-2">Phone</h3>
                <p className="text-foreground/70 font-light text-sm">+91 7066883748<br />Call us anytime.</p>
              </div>
              <div className="bg-accent/20 dark:bg-neutral p-6 rounded-2xl border border-border">
                <Mail className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-heading font-semibold mb-2">Email</h3>
                <p className="text-foreground/70 font-light text-sm">hello@hotpsycoffee.com<br />We reply within 24 hours.</p>
              </div>
              <div className="bg-accent/20 dark:bg-neutral p-6 rounded-2xl border border-border">
                <Clock className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-heading font-semibold mb-2">Hours</h3>
                <p className="text-foreground/70 font-light text-sm">Mon - Sun<br />10:30 AM – 11:30 PM</p>
              </div>
            </div>
            
            <div className="h-48 sm:h-64 rounded-3xl overflow-hidden bg-accent/20 border border-border relative">
              <div className="absolute inset-0 flex items-center justify-center text-foreground/50 flex-col gap-2">
                <MapPin className="w-10 h-10" />
                <span className="font-medium">Map Embed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
