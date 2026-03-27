const brands = [
  { name: "3M", category: "Safety PPE" },
  { name: "UDYOGI", category: "Safety Helmets & PPE" },
  { name: "DPL", category: "Hand Gloves" },
  { name: "ATG", category: "Intelligent Glove Solutions" },
  { name: "HAWS", category: "Eye Wash & Shower" },
  { name: "FALLPROTEC", category: "Height Safety Products" },
  { name: "Dräger", category: "Respiratory & Detection" },
  { name: "Streamlight", category: "Flash Lights & Head Lamps" },
  { name: "Allen Cooper", category: "Safety Shoes" },
  { name: "DuPont", category: "Work Wear (Tychem / Tyvek)" },
  { name: "ZOLL", category: "Automated External Defibrillator" },
  { name: "IKAR", category: "Height Safety Devices" },
  { name: "VENUS", category: "Respiratory & PPE" },
  { name: "FERRETERRO", category: "Lifting Materials" },
  { name: "DARK EYE", category: "Road Safety" },
  { name: "Meddo", category: "Safety Shoes & PPE" },
  { name: "Blackburn", category: "Safety Shoes" },
  { name: "Kanvee", category: "Safety PPE" },
  { name: "Honeywell", category: "Industrial Safety" },
  { name: "SOHAN", category: "Fire Extinguisher" },
  { name: "KANEX", category: "Fire Protection" },
  { name: "SUN Safety Eyewear", category: "Eye Protection" },
  { name: "WeldoSafe", category: "Leather Gloves" },
  { name: "ReflectoSafe", category: "Safety Equipment" },
  { name: "Kepro", category: "Lifting Materials" },
  { name: "Porivs", category: "Safety Shoes" },
  { name: "Aries", category: "Barricade" },
];

export default function Brands() {
  return (
    <section id="brands" className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-[#e8b820] font-body font-medium tracking-widest text-xs uppercase mb-4">
            Our Partners
          </p>
          <h2 className="font-heading font-black text-4xl sm:text-5xl uppercase text-white heading-underline center">
            TRUSTED <span className="text-[#e8b820]">BRANDS</span>
          </h2>
          <p className="font-body text-gray-500 mt-6 max-w-md mx-auto text-sm">
            We partner with {brands.length}+ world-class manufacturers to bring
            you the best safety products
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="border border-[#1a1a1a] bg-[#111] rounded-xl p-5 card-hover group text-center"
            >
              <p className="font-heading font-black text-base uppercase text-white group-hover:text-[#e8b820] transition-colors leading-tight">
                {brand.name}
              </p>
              <p className="mt-2 text-gray-600 font-body text-[10px] leading-tight">
                {brand.category}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
