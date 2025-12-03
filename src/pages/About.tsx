import about_us from "../assets/about_us.jpg";

export default function About() {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 grid gap-10 md:grid-cols-2 items-start">
        <div>
          <h1 className="text-4xl md:text-5xl font-semibold">About Us</h1>
          <p className="mt-4 text-gray-700">
            What began as a passion for food blossomed into a thriving, prosperous farm, where every crop tells a story of flavor, care, and growth. Established in early 2023, Prosperum Agri Indo cultivates authentic Thai and Indonesian produce, introducing Thai flavours to Indonesian markets.
          </p>
          <p className="mt-4 text-gray-700">
            With a deep respect and commitment to sustainability, we incorporate sustainable farming practices with modern techniques to ensure every harvest is sustainable without compromising quality. From fragrant variations of basil, vibrant florals, to exotic Ca Om, our fields are filled with the ingredients native to Thailand and Indonesia, catering to Thai restaurants.
          </p>
          <p className="mt-4 text-gray-700">
            With aims to maintain authenticity and showcase the beauty of Thai produce, Prosperum Agri Indo imports Thai seeds from Thailand, ensuring that each plant is true to its origin in flavor, appearance, and aroma. Through extensive research and excursions to Thailand, Prosperum agri indo has been working closely with trusted seed suppliers in order to guarantee the integrity of our crops. This commitment allows us to deliver premium-quality herbs and vegetables aimed at capturing the true essence of Thai cuisine, grown right in Indonesia with care and respect for culinary heritage.
          </p>
          <ul className="mt-6 list-disc list-inside space-y-2 text-gray-700">
            <li>Land size and utilization (1,950 m² with dry & flooded areas)</li>
            <li>Harvest timeline and performance (2024–2025)</li>
            <li>Restaurant Collaboration</li>
            <li>Crop-by-crop performance improvements</li>
            <li>Sustainable goals achieved (soil pH management, composting)</li>
          </ul>
        </div>
        <img
            src={about_us}
            alt="picture of farm and worker"
            className="w-full h-full rounded-lg mt-12 object-cover"
            />
      </div>
    </section>
  );
}
