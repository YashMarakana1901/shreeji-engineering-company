import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-[#e8b820] font-body font-medium tracking-widest text-xs uppercase mb-4">
            Reach Us
          </p>
          <h2 className="font-heading font-black text-4xl sm:text-5xl uppercase text-white heading-underline center">
            GET IN <span className="text-[#e8b820]">TOUCH</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact info */}
          <div className="space-y-4">
            <div className="border border-[#1a1a1a] bg-[#111] rounded-xl p-6 flex items-start gap-4 card-hover">
              <div className="w-11 h-11 rounded-lg bg-[#e8b820]/10 border border-[#e8b820]/20 flex items-center justify-center flex-shrink-0">
                <Phone size={18} className="text-[#e8b820]" />
              </div>
              <div>
                <p className="font-heading font-bold text-sm uppercase text-gray-400 mb-1">
                  Phone
                </p>
                <a href="tel:+919725015502" className="block font-body text-white hover:text-[#e8b820] transition-colors">
                  +91 97250 15502
                </a>
                <a href="tel:+919909286298" className="block font-body text-white hover:text-[#e8b820] transition-colors">
                  +91 99092 86298
                </a>
              </div>
            </div>

            <div className="border border-[#1a1a1a] bg-[#111] rounded-xl p-6 flex items-start gap-4 card-hover">
              <div className="w-11 h-11 rounded-lg bg-[#e8b820]/10 border border-[#e8b820]/20 flex items-center justify-center flex-shrink-0">
                <Mail size={18} className="text-[#e8b820]" />
              </div>
              <div>
                <p className="font-heading font-bold text-sm uppercase text-gray-400 mb-1">
                  Email
                </p>
                <a
                  href="mailto:shreejiengineering168@gmail.com"
                  className="font-body text-white hover:text-[#e8b820] transition-colors break-all"
                >
                  shreejiengineering168@gmail.com
                </a>
              </div>
            </div>

            <div className="border border-[#1a1a1a] bg-[#111] rounded-xl p-6 flex items-start gap-4 card-hover">
              <div className="w-11 h-11 rounded-lg bg-[#e8b820]/10 border border-[#e8b820]/20 flex items-center justify-center flex-shrink-0">
                <MapPin size={18} className="text-[#e8b820]" />
              </div>
              <div>
                <p className="font-heading font-bold text-sm uppercase text-gray-400 mb-1">
                  Address
                </p>
                <p className="font-body text-white text-sm leading-relaxed">
                  C-11, Sahajanand Apartment,<br />
                  Sterling Hospital Rd, Nr Gurukul Road,<br />
                  Memnagar, Ahmedabad – 380052
                </p>
              </div>
            </div>
          </div>

          {/* Quick enquiry form */}
          <div className="border border-[#1a1a1a] bg-[#111] rounded-xl p-8">
            <h3 className="font-heading font-bold text-2xl uppercase text-white mb-6">
              QUICK <span className="text-[#e8b820]">ENQUIRY</span>
            </h3>
            <div className="space-y-4">
              {[
                { label: "Your Name", type: "text", placeholder: "Enter your name" },
                { label: "Company Name", type: "text", placeholder: "Your company" },
                { label: "Phone Number", type: "tel", placeholder: "+91 XXXXXXXXXX" },
                { label: "Email Address", type: "email", placeholder: "you@company.com" },
              ].map((field) => (
                <div key={field.label}>
                  <label className="block font-body text-xs text-gray-500 uppercase tracking-widest mb-2">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full bg-[#0a0a0a] border border-[#222] text-white font-body text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-[#e8b820] placeholder:text-gray-700 transition-colors"
                  />
                </div>
              ))}
              <div>
                <label className="block font-body text-xs text-gray-500 uppercase tracking-widest mb-2">
                  Products Required
                </label>
                <textarea
                  rows={3}
                  placeholder="List the safety products you need..."
                  className="w-full bg-[#0a0a0a] border border-[#222] text-white font-body text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-[#e8b820] placeholder:text-gray-700 transition-colors resize-none"
                />
              </div>
              <button
                type="button"
                className="w-full btn-gold py-3.5 text-black font-heading font-bold text-sm uppercase tracking-widest rounded mt-2"
              >
                Send Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
