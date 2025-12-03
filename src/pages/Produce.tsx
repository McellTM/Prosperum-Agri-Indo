import chaOmImg from "../assets/produce/cha_om.jpg";
import kangkungImg from "../assets/produce/kangkung_thailand.jpg";
import sweetBasilImg from "../assets/produce/sweet_basil.jpg";
import holyBasilImg from "../assets/produce/holy_basil.jpg";
import culantroImg from "../assets/produce/culantro.jpg";
import cowslipImg from "../assets/produce/cowslip_creeper.jpg";
  
type Product = {
  name: string;
  desc: string;
  badge?: string;
  img: string;
  imgAlt: string;
};

function ProductCard({ name, desc, badge, img, imgAlt }: Product) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="overflow-hidden rounded-xl">
        <img
          src={img}
          alt={imgAlt}
          loading="lazy"
          className="h-44 w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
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
    {
      name: "Cha-Om (Climbing Wattle)",
      desc:
        "Senegalia pennata — tender shoots with a nutty, herbaceous aroma. Common in Thai omelets and curries.",
      badge: "Perennial",
      img: chaOmImg,
      imgAlt: "Cha-om young shoots bundled for cooking",
    },
    {
      name: "Morning Glory (Kangkung Air Lombok)",
      desc:
        "Ipomoea aquatica — crisp, water-grown green used in Thai and Indonesian stir-fries like Pad Pak Boong.",
      badge: "High Demand",
      img: kangkungImg,
      imgAlt: "Fresh morning glory stems and leaves",
    },
    {
      name: "Thai Sweet Basil",
      desc:
        "Ocimum basilicum — sweet, slightly peppery basil with anise notes. Grown in full sun for rich aroma.",
      badge: "In Season",
      img: sweetBasilImg,
      imgAlt: "Thai sweet basil bunches with glossy leaves",
    },
    {
      name: "Thai Holy Basil",
      desc:
        "Ocimum tenuiflorum — spicy, clove-like herb essential for Pad Kaphrao and other Thai dishes.",
      img: holyBasilImg,
      imgAlt: "Thai holy basil with purple-tinged stems",
    },
    {
      name: "Culantro (Mexican Coriander)",
      desc:
        "Eryngium foetidum — long, serrated leaves with strong coriander flavor; thrives in shaded, moist soil.",
      img: culantroImg,
      imgAlt: "Culantro rosette with long serrated leaves",
    },
    {
      name: "Cowslip Creeper (Tonkin Jasmine)",
      desc:
        "Telosma cordata — edible yellow blossoms with citrus fragrance, used in Thai salads and omelets.",
      img: cowslipImg,
      imgAlt: "Cowslip creeper yellow star-shaped flowers",
    },
  ];


  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-4xl md:text-5xl font-semibold">Our Produce</h1>
        <p className="mt-3 text-gray-700">
          Fresh, culturally authentic Thai herbs and vegetables cultivated
          sustainably in Bogor, Indonesia.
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
