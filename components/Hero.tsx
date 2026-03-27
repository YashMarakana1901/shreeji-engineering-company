"use client";

const stats = [
  { value: "500+", label: "Products" },
  { value: "8+", label: "Industries Served" },
  { value: "20+", label: "Trusted Brands" },
  { value: "100%", label: "Safety Compliance" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0a]"
    >
      {/* Background geometric shapes */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large diagonal gold band */}
        <div
          className="absolute top-0 right-0 w-[55%] h-full opacity-5"
          style={{
            background:
              "linear-gradient(135deg, transparent 30%, #e8b820 30%, #e8b820 100%)",
          }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#e8b820 1px, transparent 1px), linear-gradient(90deg, #e8b820 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Radial glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#e8b820] opacity-[0.04] blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 rounded-full bg-[#e8b820] opacity-[0.03] blur-[80px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full py-24">
        <div className="max-w-3xl">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 border border-[#e8b820]/30 bg-[#e8b820]/5 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#e8b820] animate-pulse" />
            <span className="text-[#e8b820] text-xs font-body font-medium tracking-widest uppercase">
              Trusted Safety Products Supplier
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-heading font-black text-5xl sm:text-6xl lg:text-8xl uppercase leading-[0.9] text-white mb-6">
            SAFETY
            <br />
            <span className="text-[#e8b820]">IS A WAY</span>
            <br />
            OF LIFE
          </h1>

          <p className="font-body text-gray-400 text-lg max-w-xl mb-10 leading-relaxed">
            Shreeji Engineering Co. is your trusted supplier of PPE, Industrial
            Safety, Road & Fire Safety Products — serving industries across
            Gujarat and beyond.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#products"
              className="btn-gold px-8 py-3.5 text-black font-heading font-bold text-sm uppercase tracking-widest rounded inline-block"
            >
              Browse Products
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 border border-[#e8b820]/50 text-[#e8b820] font-heading font-bold text-sm uppercase tracking-widest rounded hover:bg-[#e8b820]/10 transition-colors duration-200 inline-block"
            >
              Get a Quote
            </a>
          </div>

          {/* Product category pills */}
          <div className="mt-12 flex flex-wrap gap-2">
            {["PPE", "Fall Protection", "Lifeline", "Road Safety", "Fire Safety"].map((cat) => (
              <span key={cat} className="product-tag text-xs py-1">
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border border-[#1a1a1a] bg-[#111] rounded-xl p-6 text-center card-hover"
            >
              <p className="font-heading font-black text-4xl text-[#e8b820] leading-none">
                {stat.value}
              </p>
              <p className="font-body text-gray-500 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom diagonal divider */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#0a0a0a]"
        style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
      />
    </section>
  );
}
