interface OfferCardProps {
  offer: {
    id: string;
    title: string;
    description: string;
    code: string;
  };
}

export default function OfferCard({ offer }: OfferCardProps) {
  return (
    <div className="rounded-2xl bg-secondary text-white p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300 shadow-xl shadow-secondary/20">
      <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/40 transition-colors" />
      <h3 className="text-2xl font-heading font-bold mb-2 relative z-10">{offer.title}</h3>
      <p className="text-accent/80 mb-6 font-light relative z-10">{offer.description}</p>
      
      {offer.code ? (
        <div className="flex items-center gap-3 relative z-10">
          <span className="text-xs uppercase tracking-wider text-accent/60 font-semibold">Code:</span>
          <span className="bg-white/10 px-3 py-1 rounded-lg border border-white/20 font-mono text-[#F5E6D3] font-bold">
            {offer.code}
          </span>
        </div>
      ) : (
        <div className="inline-block mt-1 relative z-10 bg-primary px-4 py-1.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors cursor-pointer text-white shadow-md shadow-primary/20">
          Claim Now
        </div>
      )}
    </div>
  );
}
