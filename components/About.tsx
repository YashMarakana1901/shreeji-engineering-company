const highlights = [
  {
    icon: "🏭",
    title: "Engineering & Oil & Gas",
    desc: "Industrial-grade PPE and safety equipment for heavy industries",
  },
  {
    icon: "⚗️",
    title: "Chemical & Pharmaceutical",
    desc: "Chemical-resistant suits, gloves, and respiratory protection",
  },
  {
    icon: "🏗️",
    title: "Construction & Turnkey",
    desc: "Complete fall protection and lifeline systems for worksites",
  },
  {
    icon: "🛣️",
    title: "Road Projects",
    desc: "Comprehensive road safety and traffic management products",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <div>
            <p className="text-[#e8b820] font-body font-medium tracking-widest text-xs uppercase mb-4">
              Who We Are
            </p>
            <h2 className="font-heading font-black text-4xl sm:text-5xl uppercase text-white leading-tight heading-underline mb-8">
              ABOUT SHREEJI<br />
              <span className="text-[#e8b820]">ENGINEERING CO.</span>
            </h2>
            <p className="font-body text-gray-400 text-base leading-relaxed mb-4">
              Shreeji Engineering Company is a{" "}
              <span className="text-white font-medium">trusted supplier</span> of
              Safety Products with a wide range of Personal Protective Equipment
              (PPE), Industrial Safety, Road & Fire Safety Products.
            </p>
            <p className="font-body text-gray-400 text-base leading-relaxed mb-8">
              Our foremost business fields are Engineering, Oil and Gas,
              Chemical, Pharmaceutical & Food Industries. Additionally, we serve
              construction sites, Turnkey Projects & Road Projects.
            </p>

            {/* Address */}
            <div className="border border-[#1a1a1a] bg-[#111] rounded-xl p-5">
              <p className="text-[#e8b820] font-body text-xs font-medium uppercase tracking-widest mb-3">
                Our Location
              </p>
              <p className="text-gray-300 font-body text-sm leading-relaxed">
                C-11, Sahajanand Apartment, Sterling Hospital Rd,<br />
                Nr Gurukul Road, Memnagar, Ahmedabad – 380052
              </p>
            </div>
          </div>

          {/* Right: highlight cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="border border-[#1a1a1a] bg-[#111] rounded-xl p-6 card-hover group"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-heading font-bold text-lg uppercase text-white mb-2 group-hover:text-[#e8b820] transition-colors">
                  {item.title}
                </h3>
                <p className="font-body text-gray-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
