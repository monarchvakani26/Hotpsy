import Image from "next/image";

interface MenuCardProps {
  item: {
    id: string;
    name: string;
    price: number;
    description: string;
    image: string;
  };
}

export default function MenuCard({ item }: MenuCardProps) {
  return (
    <div className="group rounded-2xl bg-white dark:bg-neutral border border-border overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      <div className="relative h-56 w-full overflow-hidden">
        <Image 
          src={item.image} 
          alt={item.name} 
          fill 
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-heading font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
            {item.name}
          </h3>
          <span className="font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full text-sm">
            ₹{item.price}
          </span>
        </div>
        <p className="text-foreground/70 text-sm font-light flex-1">
          {item.description}
        </p>
        <button className="mt-4 w-full py-2.5 rounded-xl text-primary border border-primary/20 hover:bg-primary hover:text-white transition-colors font-medium">
          Add to Order
        </button>
      </div>
    </div>
  );
}
