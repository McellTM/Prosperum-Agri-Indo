const team = [
  {
    name: "Max Chandra",
    role: "Co-founder",
    img: "/images/jade.jpg",
    bio: "Does this and that and a little bit more of that... Marcell hates midterms and finals",
  },
  {
    name: "Zach Chandra",
    role: "Co-founder",
    img: "/images/alex.jpg",
    bio: "Does this and that and a little bit more of that... Marcell hates midterms and finals",
  },
  {
    name: "member 46",
    role: "Backend Engineer",
    img: "/images/sara.jpg",
    bio: "Does this and that and a little bit more of that... Marcell hates midterms and finals.",
  },
  {
    name: "member 3",
    role: "UI/UX Designer",
    img: "/images/ravi.jpg",
    bio: "Does this and that and a little bit more of that... Marcell hates midterms and finals",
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
