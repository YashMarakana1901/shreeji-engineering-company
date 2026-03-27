"use client";
import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { categories, products, type Category } from "@/data/products";

export default function ProductGallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeSubcat, setActiveSubcat] = useState("all");
  const [search, setSearch] = useState("");

  // Get subcategories for active category
  const subcategories = useMemo(() => {
    if (activeCategory === "all") return [];
    const cats = products
      .filter((p) => p.category === activeCategory)
      .map((p) => p.subcategory);
    return ["all", ...Array.from(new Set(cats))];
  }, [activeCategory]);

  // Filtered products
  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = activeCategory === "all" || p.category === activeCategory;
      const matchSub = activeSubcat === "all" || p.subcategory === activeSubcat;
      const matchSearch =
        search === "" ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.subcategory.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSub && matchSearch;
    });
  }, [activeCategory, activeSubcat, search]);

  // Group by subcategory
  const grouped = useMemo(() => {
    const map: Record<string, typeof filtered> = {};
    filtered.forEach((p) => {
      if (!map[p.subcategory]) map[p.subcategory] = [];
      map[p.subcategory].push(p);
    });
    return map;
  }, [filtered]);

  const activeCat = categories.find((c) => c.id === activeCategory);

  return (
    <section id="products" className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#e8b820] font-body font-medium tracking-widest text-xs uppercase mb-4">
            Our Range
          </p>
          <h2 className="font-heading font-black text-4xl sm:text-5xl uppercase text-white heading-underline center">
            PRODUCT <span className="text-[#e8b820]">GALLERY</span>
          </h2>
          <p className="font-body text-gray-500 mt-6 max-w-xl mx-auto text-sm">
            500+ safety products across 6 major categories — browse by category
            and filter by sub-type
          </p>
        </div>

        {/* Search bar */}
        <div className="relative max-w-md mx-auto mb-10">
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#111] border border-[#222] text-white font-body text-sm pl-10 pr-10 py-3 rounded-lg focus:outline-none focus:border-[#e8b820] placeholder:text-gray-600 transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setActiveSubcat("all");
                setSearch("");
              }}
              className={`filter-btn flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-body font-medium border transition-all duration-200 ${
                activeCategory === cat.id
                  ? "active border-[#e8b820]"
                  : "border-[#222] text-gray-400 hover:border-[#e8b820]/40 hover:text-white bg-[#111]"
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
              <span
                className={`text-xs px-1.5 py-0.5 rounded ${
                  activeCategory === cat.id
                    ? "bg-black/20 text-black"
                    : "bg-[#1a1a1a] text-gray-500"
                }`}
              >
                {cat.id === "all"
                  ? products.length
                  : products.filter((p) => p.category === cat.id).length}
              </span>
            </button>
          ))}
        </div>

        {/* Sub-category tabs */}
        {subcategories.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {subcategories.map((sub) => (
              <button
                key={sub}
                onClick={() => setActiveSubcat(sub)}
                className={`px-3 py-1.5 rounded-full text-xs font-body font-medium border transition-all duration-200 ${
                  activeSubcat === sub
                    ? "border-[#e8b820] bg-[#e8b820]/10 text-[#e8b820]"
                    : "border-[#1a1a1a] text-gray-500 hover:border-[#e8b820]/30 bg-[#0a0a0a]"
                }`}
              >
                {sub === "all" ? "All Sub-types" : sub}
              </button>
            ))}
          </div>
        )}

        {/* Results count */}
        <div className="mb-8 flex items-center justify-between">
          <p className="text-gray-600 font-body text-sm">
            Showing{" "}
            <span className="text-[#e8b820] font-medium">{filtered.length}</span>{" "}
            products
            {activeCat && activeCat.id !== "all" && (
              <> in <span className="text-white">{activeCat.label}</span></>
            )}
          </p>
          {search && (
            <p className="text-gray-600 font-body text-sm">
              Results for &ldquo;<span className="text-white">{search}</span>&rdquo;
            </p>
          )}
        </div>

        {/* Product groups */}
        {Object.keys(grouped).length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">🔍</p>
            <p className="text-gray-500 font-body">No products found. Try a different search.</p>
          </div>
        ) : (
          <div className="space-y-12">
            {Object.entries(grouped).map(([subcat, items]) => (
              <div key={subcat}>
                {/* Subcategory heading */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-1 h-6 bg-[#e8b820] rounded-full" />
                  <h3 className="font-heading font-bold text-lg uppercase text-white">
                    {subcat}
                  </h3>
                  <span className="product-tag">{items.length} items</span>
                  <div className="flex-1 h-px bg-[#1a1a1a]" />
                </div>

                {/* Product cards grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {items.map((product) => (
                    <div
                      key={product.id}
                      className="group border border-[#1a1a1a] bg-[#111] rounded-xl p-5 card-hover cursor-pointer text-center"
                    >
                      {/* Icon area — placeholder for product image */}
                      <div className="w-full aspect-square rounded-lg bg-[#1a1a1a] flex items-center justify-center text-4xl mb-3 group-hover:bg-[#222] transition-colors">
                        {product.icon}
                      </div>
                      <p className="font-body text-gray-300 text-xs leading-tight group-hover:text-white transition-colors">
                        {product.name}
                      </p>
                      <p className="mt-1.5 text-[#e8b820] text-[10px] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        Enquire Now →
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 text-center border border-[#1a1a1a] bg-[#111] rounded-2xl p-10">
          <h3 className="font-heading font-black text-3xl uppercase text-white mb-3">
            NEED A <span className="text-[#e8b820]">CUSTOM QUOTE?</span>
          </h3>
          <p className="font-body text-gray-500 text-sm mb-6 max-w-md mx-auto">
            Can&apos;t find what you&apos;re looking for? Contact us and we&apos;ll source it for you.
          </p>
          <a
            href="#contact"
            className="btn-gold px-8 py-3.5 text-black font-heading font-bold text-sm uppercase tracking-widest rounded inline-block"
          >
            Request a Quote
          </a>
        </div>
      </div>
    </section>
  );
}
