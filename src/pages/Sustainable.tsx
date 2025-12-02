type Item = { title: string; text: string };

export default function Sustainable() {
const items: Item[] = [
  {
    title: "Environmental Management",
    text:
      "Sustainable production in a tropical climate requires balancing environmental awareness with practical crop protection. Pest control follows a selective, low-impact approach: root pests like termites and nematodes are treated sparingly with Furadan, while leaf caterpillars and fungus are managed through pruning and minimal pesticide use. The farm’s terraced landscape prevents flooding during the rainy season (January–June), while consistent rainfall in the dry season (July–December) ensures water availability. Irrigation uses mountain spring water pumped manually, and paranet shade nets protect young basil and culantro from excessive heat.",
  },
  {
    title: "Supply Chain and Resource Management",
    text:
      "The farm’s supply chain emphasizes freshness and efficiency. Orders are received a day in advance, with twice-weekly harvests to ensure peak quality. Morning glory leads in volume, followed by sweet and holy basil. Seeds take up to two months to source, so procurement runs alongside land preparation. Propagation uses basil seeds, culantro shoots, morning glory cuttings, and cha-om air layering. Fertilizer and tools are sourced locally, with a balance of organic and chemical inputs—mainly fermented goat manure—to protect soil health and reduce waste.",
  },
  {
    title: "Scheduling and Task Assignments",
    text:
      "Operations run from 7:00 a.m. to 12:00 p.m., six days a week, avoiding Bogor’s afternoon rains. The permanent worker maintains crops, rotates planting, and handles deliveries twice weekly. The temporary worker assists as needed, while the coordinator oversees land prep, seed sourcing, scheduling, and procurement of tools and fertilizers. This structured workflow ensures steady production and effective use of labor despite weather constraints.",
  },
  {
    title: "Budget Planning and Resource Allocation",
    text:
      "Farm budgeting is based on projected crop needs and plant counts. Because many Thai herbs are uncommon in Indonesia, cost estimates remain flexible, supported by a reserve fund for unforeseen expenses. Operations began in early 2024 on 1,700 m² of land and later expanded by 250 m² for morning glory to meet demand. The workforce includes one permanent worker, one temporary laborer, and one coordinator managing all planning and operations.",
  },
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
