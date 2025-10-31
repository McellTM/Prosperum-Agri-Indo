type Item = { title: string; text: string };

export default function Sustainable() {
  const items: Item[] = [
    { title: "Drip Irrigation", text: "Precise water delivery reduces runoff and improves nutrient uptake." },
    { title: "Cover Crops", text: "Living covers feed soil microbes and boost organic matter." },
    { title: "Integrated Pest Management", text: "Beneficial insects and scouting replace broad-spectrum sprays." },
    { title: "Compost & Biochar", text: "On-farm amendments increase water retention and flavor density." },
  ];

  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-4xl md:text-5xl font-semibold">Sustainable Farming</h1>
        <p className="mt-4 max-w-3xl text-gray-700">
          Great flavor starts with healthy soil. Our regenerative approach protects biodiversity, conserves water,
          and delivers produce with longer shelf life.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {items.map((i) => (
            <div key={i.title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-lg">{i.title}</h3>
              <p className="mt-2 text-gray-700">{i.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
