"use client";
import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#products", label: "Products" },
  { href: "#industries", label: "Industries" },
  { href: "#brands", label: "Brands" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#e8b820] text-black text-xs py-1.5 px-4 flex justify-center gap-6 font-medium flex-wrap">
        <a href="tel:+919725015502" className="flex items-center gap-1 hover:underline">
          <Phone size={11} /> +91 97250 15502
        </a>
        <a href="tel:+919909286298" className="flex items-center gap-1 hover:underline">
          <Phone size={11} /> +91 99092 86298
        </a>
        <a href="mailto:shreejiengineering168@gmail.com" className="flex items-center gap-1 hover:underline">
          <Mail size={11} /> shreejiengineering168@gmail.com
        </a>
      </div>

      {/* Main nav */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0a0a0a]/95 backdrop-blur-md shadow-[0_2px_30px_rgba(0,0,0,0.5)]"
            : "bg-[#0a0a0a]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-[#e8b820] flex items-center justify-center font-black text-black text-lg leading-none">
              S
            </div>
            <div>
              <p className="text-white font-heading font-bold text-lg leading-tight tracking-wider uppercase">
                SHREEJI
              </p>
              <p className="text-[#e8b820] font-body text-[10px] tracking-[0.2em] uppercase leading-tight">
                Engineering Co.
              </p>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm text-gray-300 hover:text-[#e8b820] font-body font-medium transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute bottom-1 left-4 right-4 h-[2px] bg-[#e8b820] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </a>
            ))}
            <a
              href="#contact"
              className="ml-4 px-5 py-2 btn-gold text-black font-heading font-bold text-sm uppercase tracking-wider rounded"
            >
              Get Quote
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden bg-[#111] border-t border-[#222] px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-2.5 text-gray-300 hover:text-[#e8b820] font-body font-medium border-b border-[#1a1a1a] text-sm"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="block mt-3 text-center py-2.5 btn-gold text-black font-heading font-bold text-sm uppercase tracking-wider rounded"
            >
              Get Quote
            </a>
          </div>
        )}
      </nav>
    </>
  );
}
