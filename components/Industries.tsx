const industries = [
  { icon: "⚙️", name: "Engineering", desc: "Heavy machinery & industrial safety" },
  { icon: "🛢️", name: "Oil & Gas", desc: "Hazard-zone PPE & fire protection" },
  { icon: "🧪", name: "Chemical", desc: "Chemical-resistant protective gear" },
  { icon: "🍽️", name: "Food & Beverage", desc: "Hygienic PPE for food-safe environments" },
  { icon: "💊", name: "Pharmaceutical", desc: "Cleanroom & lab safety products" },
  { icon: "🏗️", name: "Construction", desc: "Fall arrest & site safety systems" },
  { icon: "🔧", name: "Turnkey Projects", desc: "Complete project safety solutions" },
  { icon: "🛣️", name: "Road Projects", desc: "Traffic control & road safety products" },
];

export default function Industries() {
  return (
    <section id="industries" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-[#e8b820] font-body font-medium tracking-widest text-xs uppercase mb-4">
            Sectors We Serve
          </p>
          <h2 className="font-heading font-black text-4xl sm:text-5xl uppercase text-white heading-underline center">
            INDUSTRIES <span className="text-[#e8b820]">SERVED</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {industries.map((ind) => (
            <div
              key={ind.name}
              className="border border-[#1a1a1a] bg-[#111] rounded-xl p-6 card-hover group text-center"
            >
              <div className="text-4xl mb-4">{ind.icon}</div>
              <h3 className="font-heading font-bold text-lg uppercase text-white mb-2 group-hover:text-[#e8b820] transition-colors">
                {ind.name}
              </h3>
              <p className="font-body text-gray-600 text-xs leading-relaxed">
                {ind.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
