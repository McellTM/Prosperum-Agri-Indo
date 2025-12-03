import zachImg from "../assets/zach.jpg";
import sunghiImg from "../assets/sunghi.jpeg";
import asepImg from "../assets/asep.jpeg";
import adeImg from "../assets/ade.jpeg";


const team = [
  {
    name: "Zacharias Chandra",
    role: "Farm Operations Manager",
    img: zachImg,
    bio: "Oversees monthly farm planning and operations, from seed sourcing to training, SOP development, and day-to-day coordination across all crop areas.",
  },
  {
    name: "Sun Hie",
    role: "Operations & Administration Coordinator",
    img: sunghiImg,
    bio: "Coordinates daily and weekly farm activities, manages equipment needs, assists in staff training and briefings, maintains operational and financial records, and ensures compliance with procurement and legal requirements.",
  },
  {
    name: "Asep Saepudin",
    role: "Field Supervisor (Monthly Employee)",
    img: asepImg,
    bio: "Manages plant care, harvesting, and logistics while supervising daily workers and communicating field conditions and operational needs to management.",
  },
  {
    name: "Ade Kurnia",
    role: "Field Worker (Daily Employee)",
    img: adeImg,
    bio: "Supports plant maintenance and harvesting activities under the guidance of the Field Supervisor, ensuring consistent quality and care in daily operations.",
  },
];


export default function TeamSection() {
  return (
    <section className="py-20 bg-gray-50" id="team">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">Meet the Team</h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          We’re a passionate group of developers, designers, and thinkers building innovative digital experiences.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
              <p className="text-indigo-600 mb-2">{member.role}</p>
              <p className="text-gray-500 text-sm">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
