"use client";

import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative py-28 bg-[#020209] overflow-hidden"
    >
      {/* Top glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-px bg-linear-to-r from-transparent via-blue-700/50 to-transparent" />
      {/* Glow */}
      <div className="absolute bottom-0 right-0 w-125 h-125 bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-75 h-75 bg-blue-800/8 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* CTA Banner */}
        <div className="relative rounded-3xl overflow-hidden mb-20 bg-linear-to-br from-blue-900/40 via-blue-950/30 to-black border border-blue-700/30 p-10 md:p-16 text-center">
          <div className="absolute inset-0 bg-linear-to-br from-blue-600/10 to-transparent pointer-events-none" />
          <div className="relative z-10">
            <p className="text-blue-400 text-sm font-medium tracking-widest uppercase mb-4">
              Lets work together
            </p>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
              Ready to build your
              <br />
              <span className="text-blue-400">next big thing?</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto mb-10">
              Lets discuss your project, your goals, and how we can help you
              cross the bridge to digital success.
            </p>
            <a
              href="mailto:hello@drawbridge.dev"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 shadow-xl shadow-blue-900/50 hover:shadow-blue-600/30"
            >
              Get In Touch <ArrowRight size={16} />
            </a>
          </div>
        </div>

        {/* Contact grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left — Contact info */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-700/40 bg-blue-950/30 text-blue-400 text-xs font-medium tracking-wider uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              Contact
            </div>
            <h3 className="text-3xl font-black text-white mb-4">
              Start a <span className="text-blue-400">conversation</span>
            </h3>
            <p className="text-gray-400 text-base leading-relaxed mb-8">
              Whether you have a clear vision or just an idea — we are here to
              listen and help you figure out the best path forward.
            </p>

            <div className="flex flex-col gap-5">
              {[
                { icon: Mail, label: "Email", value: "hello@drawbridge.dev" },
                { icon: Phone, label: "Phone", value: "+1 (555) 000-0000" },
                { icon: MapPin, label: "Location", value: "San Francisco, CA" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-blue-950 border border-blue-800/50 shrink-0">
                    <Icon size={18} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider">
                      {label}
                    </p>
                    <p className="text-white text-sm font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div className="bg-white/3 border border-blue-900/30 rounded-2xl p-8">
            <form
              className="flex flex-col gap-5"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-2 block">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Smith"
                    className="w-full bg-white/4 border border-blue-900/40 focus:border-blue-600/70 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-2 block">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="john@company.com"
                    className="w-full bg-white/4 border border-blue-900/40 focus:border-blue-600/70 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-2 block">
                  Project Type
                </label>
                <select className="w-full bg-white/4 border border-blue-900/40 focus:border-blue-600/70 rounded-xl px-4 py-3 text-sm text-gray-300 outline-none transition-colors">
                  <option value="" className="bg-[#0a0a1a]">
                    Select a service
                  </option>
                  <option value="web" className="bg-[#0a0a1a]">
                    Web Development
                  </option>
                  <option value="mobile" className="bg-[#0a0a1a]">
                    Mobile App
                  </option>
                  <option value="design" className="bg-[#0a0a1a]">
                    UI/UX Design
                  </option>
                  <option value="strategy" className="bg-[#0a0a1a]">
                    Strategy & Consulting
                  </option>
                  <option value="other" className="bg-[#0a0a1a]">
                    Other
                  </option>
                </select>
              </div>

              <div>
                <label className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-2 block">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full bg-white/4 border border-blue-900/40 focus:border-blue-600/70 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 shadow-lg shadow-blue-900/40 mt-1"
              >
                Send Message <ArrowRight size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
