export default function About() {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 grid gap-10 md:grid-cols-2 items-start">
        <div>
          <h1 className="text-4xl md:text-5xl font-semibold">About Us</h1>
          <p className="mt-4 text-gray-700">
            GreenSupply is a family-run farm network in California. We partner with chefs who care about provenance and
            consistency. Our team manages planting schedules, harvest windows, and cold-chain logistics so you get peak
            produce—every time.
          </p>
          <ul className="mt-6 list-disc list-inside space-y-2 text-gray-700">
            <li>Chef tastings & seasonal planning</li>
            <li>Harvest-to-delivery under 24 hours (regional)</li>
            <li>Case labeling & traceability</li>
          </ul>
        </div>
        <div className="aspect-4/3 rounded-3xl bg-gray-200" />
      </div>
    </section>
  );
}
