import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#020d0d]"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/bg.png"
          alt="Drawbridge background"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay so text stays readable */}
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-linear-to-b from-black/40 via-transparent to-black/60" />
      </div>

      {/* ── Content overlay ──────────────────────────────── */}
      <div className="relative z-10 min-h-screen flex flex-col justify-between px-8 md:px-16 lg:px-24 py-0">
        {/* Top — "Welcome" label (below nav) */}
        <div className="pt-36">
          <p className="text-gray-500 text-[11px] tracking-[0.35em] uppercase">
            Welcome
          </p>
          <div
            className="w-5 h-px mt-2"
            style={{ background: "rgba(0,212,160,0.5)" }}
          />
        </div>

        {/* Middle — Main heading + Discover CTA */}
        <div className="flex items-center justify-between gap-8">
          {/* Stacked spaced-out text */}
          <div>
            <h1 className="leading-[1.12]">
              <span
                className="block font-black uppercase"
                style={{
                  fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
                  letterSpacing: "0.28em",
                  color: "#00d4a0",
                }}
              >
                D R A W
              </span>
              <span
                className="block font-black uppercase text-white"
                style={{
                  fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
                  letterSpacing: "0.28em",
                }}
              >
                B R I D G E
              </span>
            </h1>

            {/* Mobile Discover */}
            <Link
              href="#services"
              className="lg:hidden inline-flex items-center gap-3 mt-8 group"
            >
              <div className="relative border border-white/20 px-7 py-3 hover:border-teal-400/60 transition-colors duration-300">
                <CornerBrackets />
                <span className="text-white tracking-[0.22em] text-xs font-semibold group-hover:text-teal-400 transition-colors">
                  DISCOVER
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Discover button */}
          <Link
            href="#services"
            className="hidden lg:block shrink-0 group"
            aria-label="Discover our services"
          >
            <div className="relative border border-white/18 px-12 py-5 hover:border-teal-400/50 transition-colors duration-300">
              <CornerBrackets />
              <span className="block text-white tracking-[0.22em] text-sm font-semibold group-hover:text-teal-400 transition-colors">
                DISCOVER
              </span>
            </div>
          </Link>
        </div>

        {/* Bottom — utility links (Sirin Labs bottom-right icons) */}
        <div className="flex items-center justify-end gap-6 pb-10">
          {[
            { label: "MORE", href: "#portfolio" },
            { label: "CONTACT", href: "#contact" },
          ].map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-[10px] tracking-[0.28em] uppercase text-gray-500 hover:text-teal-400 transition-colors duration-200"
            >
              {label}
            </Link>
          ))}
          {/* Vertical separator + scroll indicator */}
          <div className="w-px h-5 bg-gray-700/60" />
          <Link
            href="#services"
            className="flex flex-col items-center gap-1 group"
            aria-label="Scroll down"
          >
            <span className="w-px h-8 bg-linear-to-b from-transparent to-teal-500/60 group-hover:to-teal-400 transition-colors" />
            <span className="text-[10px] tracking-[0.2em] uppercase text-gray-600 group-hover:text-teal-400 transition-colors">
              SCROLL
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

/** Corner bracket decorations for the Discover button */
const CornerBrackets = () => (
  <>
    <span className="absolute -top-px -left-px w-3 h-3 border-t border-l border-teal-400/70" />
    <span className="absolute -top-px -right-px w-3 h-3 border-t border-r border-teal-400/70" />
    <span className="absolute -bottom-px -left-px w-3 h-3 border-b border-l border-teal-400/70" />
    <span className="absolute -bottom-px -right-px w-3 h-3 border-b border-r border-teal-400/70" />
  </>
);

export default Hero;
