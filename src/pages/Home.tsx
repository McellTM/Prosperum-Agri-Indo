import { Link } from "react-router-dom";

function Feature({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="mt-2 text-gray-700">{text}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section
        className="bg-[url('/src/assets/hero.JPG')] bg-cover bg-center bg-no-repeat"
        >
        <div className="mx-auto max-w-6xl px-4 pt-15 pb-85
         grid gap-10 md:grid-cols-2 items-start justify-start rounded-3xl">
            <div>
            <h1 className="text-4xl md:text-5xl font-semibold">
                Farm-fresh produce for restaurants
            </h1>
            <p className="mt-4 text-gray-700">
                Harvested at peak freshness, delivered with cold-chain care.
            </p>
            <div className="mt-6 flex gap-3">
                <Link
                to="/produce"
                className="inline-flex items-center rounded-xl bg-[#C4A17E] px-5 py-2.5 text-black hover:text-white"
                >
                Browse Produce
                </Link>
                <Link
                to="/sustainable-farming"
                className="inline-flex items-center rounded-xl bg-[#C4A17E] px-5 py-2.5 text-black hover:text-white"
                >
                Our Farming
                </Link>
            </div>
            </div>
        </div>
        </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl md:text-4xl font-semibold">Why chefs choose us</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <Feature title="Consistent Quality" text="Tight specs and chef-driven harvest standards." />
            <Feature title="Reliable Delivery" text="Scheduled drops 6 days/week with refrigerated transport." />
            <Feature title="Regenerative Farming" text="Soil-first practices that improve taste and shelf life." />
          </div>
        </div>
      </section>

      <section className="bg-green-50">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center">
          <h3 className="text-2xl font-semibold">Ready for a custom chef’s box?</h3>
          <p className="mt-2 text-gray-700">Tell us your menu needs—we’ll curate a weekly mix.</p>
          <Link to="/contact" className="mt-5 inline-flex items-center rounded-xl bg-green-700 px-5 py-2.5 text-white hover:bg-green-800">
            Get a Quote
          </Link>
        </div>
      </section>
    </>
  );
}
