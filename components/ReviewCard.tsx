import { Star } from "lucide-react";

interface ReviewCardProps {
  review: {
    id: string;
    name: string;
    rating: number;
    text: string;
    time: string;
  };
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="bg-white dark:bg-neutral p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-1 mb-4 text-[#FFB800]">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className={`w-4 h-4 ${i < review.rating ? "fill-current" : "text-border"}`} />
        ))}
      </div>
      <p className="text-foreground/80 italic mb-6 min-h-[4rem]">&quot;{review.text}&quot;</p>
      <div className="flex items-center justify-between">
        <span className="font-heading font-semibold text-foreground">{review.name}</span>
        <span className="text-xs text-foreground/50">{review.time}</span>
      </div>
    </div>
  );
}
