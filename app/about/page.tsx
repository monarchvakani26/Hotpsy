import Image from "next/image";
import { Coffee, Award, Heart, Leaf } from "lucide-react";

export default function AboutPage() {
  const values = [
    { icon: <Coffee className="w-8 h-8 text-primary" />, title: "Premium Roasts", desc: "We source the finest beans from sustainable farms." },
    { icon: <Leaf className="w-8 h-8 text-primary" />, title: "Eco-Friendly", desc: "100% compostable packaging and ethical sourcing." },
    { icon: <Heart className="w-8 h-8 text-primary" />, title: "Community First", desc: "A cozy space to connect, work, and relax." },
    { icon: <Award className="w-8 h-8 text-primary" />, title: "Award Winning", desc: "Voted Best Cafe in Mumbai 2024." },
  ];

  return (
    <div className="pt-32 pb-20 min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">Our Story</h1>
          <p className="text-lg font-light text-foreground/80 leading-relaxed">
            Hotpsy Coffee started as a small dream in 2020 to bring a truly premium, pure vegetarian cafe experience to Kandivali. We believe that coffee is more than just a drink; it&apos;s a ritual, a moment of peace, and a catalyst for great conversations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl border border-border">
            <Image src="/images/hero-bg.png" alt="Cafe Interior" fill className="object-cover" />
          </div>
          <div>
            <h2 className="text-3xl font-heading font-bold mb-6">The Hotpsy Difference</h2>
            <p className="text-foreground/80 font-light mb-6 leading-relaxed">
              Every cup of Hotpsy coffee is crafted with precision. Our baristas are trained in the art of espresso, ensuring that the rich, complex flavors of our beans shine through. Paired with our meticulously curated comfort food menu, your visit to Hotpsy is designed to be an escape from the ordinary.
            </p>
            <p className="text-foreground/80 font-light leading-relaxed">
              We&apos;re passionate about sustainability. From our compostable cups to our ethically sourced beans, we strive to make a positive impact on both our community and the environment.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <div key={i} className="bg-accent/20 dark:bg-neutral p-8 rounded-2xl text-center border border-border">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                {v.icon}
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">{v.title}</h3>
              <p className="text-foreground/70 font-light text-sm">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
