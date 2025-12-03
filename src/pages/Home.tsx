import { Link } from "react-router-dom";
import TeamSection from "../components/Team";
import heroVideo from "../assets/paiweb_vid_1.mp4";
import heroImg from "../assets/heroimg.jpg";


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
  className="bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: `url(${heroImg})` }}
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
        <br />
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

      <br className="border-t-2 border-black"/>

      <section className="w-full flex flex-row items-stretch bg-gray-100 p-14">
        {/* Left: Video */}
        <div className="flex-1 pr-8">
          <video
            className="w-full h-full object-cover rounded-2xl"
            controls
            autoPlay
            muted
            loop
          >
            <source src={heroVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Right: Text */}
        <div className="flex-1 flex items-center">
          <Feature
            title="Consistent Quality"
            text="The farm officially began operations in 2023. Having interviewed Thai chefs who had worked closely with these ingredients in the culinary space, he recognized a gap: many of these crops were either underrepresented, and inconsistently supplied. By cultivating Thai vegetables domestically, Prosperum Agri Indo aimed to ensure freshness, preserve cultural authenticity, and expand access to premium Thai produce. Beyond flavor and agricultural interest, sustainability would become a defining pillar of the farm’s identity. Zach was motivated by the belief that responsible cultivation practices not only protect the land, but also elevate the quality of the harvest, while involving local communities in the economic benefit that comes with cultivating productive farmland. This led to the implementation of soil-focused farming methods, and reduced pesticide dependence. Prosperum Agri Indo continues to explore regenerative approaches that honor both the ecosystem and the communities it serves."
          />
        </div>
      </section>


      <TeamSection/>

      <section className="bg-green-50 mt-5">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center">
          <h3 className="text-2xl font-semibold">Ready for your custom order?</h3>
          <p className="mt-2 text-gray-700">Tell us your menu needs—we’ll curate a weekly mix.</p>
          <Link to="/contact" className="mt-5 inline-flex items-center rounded-xl bg-green-700 px-5 py-2.5 text-white hover:bg-green-800">
            Get a Quote
          </Link>
        </div>
      </section>
    </>
  );
}
