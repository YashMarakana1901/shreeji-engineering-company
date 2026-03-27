import { Phone, Mail, MapPin } from "lucide-react";

const productCategories = [
  "PPE & Safety Helmets",
  "Eye & Ear Protection",
  "Face Masks & Shields",
  "Hand Gloves",
  "Safety Shoes",
  "Body Harness & Lanyards",
  "Fall Protection Devices",
  "Lifeline Systems",
  "Work Wear",
  "Road Safety Products",
  "Fire Safety Products",
  "Lifting Equipment",
];

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-full bg-[#e8b820] flex items-center justify-center font-black text-black text-lg">
                S
              </div>
              <div>
                <p className="text-white font-heading font-bold text-lg leading-tight tracking-wider uppercase">
                  SHREEJI
                </p>
                <p className="text-[#e8b820] font-body text-[10px] tracking-[0.2em] uppercase">
                  Engineering Co.
                </p>
              </div>
            </div>
            <p className="font-body text-gray-600 text-sm leading-relaxed mb-5">
              Trusted supplier of PPE, Industrial Safety, Road & Fire Safety
              Products across India.
            </p>
            <p className="font-heading font-black text-xl text-[#e8b820] uppercase tracking-wide">
              SAFETY IS A WAY OF LIFE
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-widest text-white mb-5">
              Products
            </h4>
            <ul className="space-y-2">
              {productCategories.map((p) => (
                <li key={p}>
                  <a
                    href="#products"
                    className="font-body text-gray-600 text-xs hover:text-[#e8b820] transition-colors"
                  >
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-widest text-white mb-5">
              Industries
            </h4>
            <ul className="space-y-2">
              {[
                "Engineering",
                "Oil & Gas",
                "Chemical",
                "Pharmaceutical",
                "Food & Beverage",
                "Construction",
                "Turnkey Projects",
                "Road Projects",
              ].map((i) => (
                <li key={i}>
                  <span className="font-body text-gray-600 text-xs">{i}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-widest text-white mb-5">
              Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone size={14} className="text-[#e8b820] mt-0.5 flex-shrink-0" />
                <div>
                  <a href="tel:+919725015502" className="block font-body text-gray-400 text-xs hover:text-[#e8b820] transition-colors">
                    +91 97250 15502
                  </a>
                  <a href="tel:+919909286298" className="block font-body text-gray-400 text-xs hover:text-[#e8b820] transition-colors">
                    +91 99092 86298
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={14} className="text-[#e8b820] mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:shreejiengineering168@gmail.com"
                  className="font-body text-gray-400 text-xs hover:text-[#e8b820] transition-colors break-all"
                >
                  shreejiengineering168@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={14} className="text-[#e8b820] mt-0.5 flex-shrink-0" />
                <p className="font-body text-gray-400 text-xs leading-relaxed">
                  C-11, Sahajanand Apartment,<br />
                  Sterling Hospital Rd, Memnagar,<br />
                  Ahmedabad – 380052
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[#1a1a1a] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-gray-700 text-xs">
            © {new Date().getFullYear()} Shreeji Engineering Co. All rights reserved.
          </p>
          <p className="font-body text-gray-700 text-xs">
            Ahmedabad, Gujarat, India
          </p>
        </div>
      </div>
    </footer>
  );
}
