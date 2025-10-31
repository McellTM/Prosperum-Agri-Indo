type Product = {
  name: string;
  desc: string;
  badge?: string;
};

function ProductCard({ name, desc, badge }: Product) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-semibold">{name}</h3>
        {badge && (
          <span className="text-xs rounded-full bg-yellow-100 px-2 py-1 text-yellow-800">
            {badge}
          </span>
        )}
      </div>
      <p className="mt-2 text-gray-700">{desc}</p>
    </div>
  );
}

export default function Produce() {
  const list: Product[] = [
    { name: "Heirloom Tomatoes", desc: "Variety mix, 10 lb flat", badge: "In Season" },
    { name: "Little Gem Lettuce", desc: "12 ct, hydro-cooled" },
    { name: "Basil (Genovese)", desc: "1 lb clamshell" },
    { name: "Persian Cucumbers", desc: "20 lb case" },
    { name: "Rainbow Carrots", desc: "10 lb bunch, tops on" },
    { name: "Baby Kale Mix", desc: "3 lb foodservice bag" },
  ];

  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-4xl md:text-5xl font-semibold">Produce</h1>
        <p className="mt-3 text-gray-700">
          Standard packs listed—ask about custom specs and weekly chef boxes.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {list.map((p) => (
            <ProductCard key={p.name} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
