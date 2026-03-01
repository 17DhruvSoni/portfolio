import { motion } from "motion/react";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-[#070706] border-t border-[#1a1917]">
      {/* Top bar */}
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left */}
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-[#f5e642] flex items-center justify-center">
            <span className="text-[#0c0b09] text-xs" style={{ fontWeight: 800 }}>DS</span>
          </div>
          <div>
            <div className="text-[#e8e6e0] text-sm" style={{ fontWeight: 700 }}>Dhruv Soni</div>
            <div className="text-[#6b6860] text-xs">CE Student · Mumbai</div>
          </div>
        </div>

        {/* Center nav */}
        <div className="flex items-center gap-8">
          {["About", "Projects", "Skills", "Education", "Contact"].map((item) => (
            <button
              key={item}
              onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}
              className="text-[#6b6860] text-xs tracking-widest uppercase hover:text-[#f5e642] transition-colors"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Right social */}
        <div className="flex items-center gap-3">
          {[
            { icon: <Github size={15} />, href: "#" },
            { icon: <Linkedin size={15} />, href: "#" },
            { icon: <Mail size={15} />, href: "mailto:dhruvsoni172006@gmail.com" },
          ].map((s, i) => (
            <a
              key={i}
              href={s.href}
              className="w-9 h-9 border border-[#2a2825] flex items-center justify-center text-[#6b6860] hover:border-[#f5e642] hover:text-[#f5e642] transition-all"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#1a1917]">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <p className="text-[#3a3835] text-xs">
            © 2026 Dhruv Soni. All rights reserved.
          </p>
          <button
            onClick={scrollTop}
            className="flex items-center gap-2 text-[#6b6860] text-xs tracking-widest uppercase hover:text-[#f5e642] transition-colors group"
          >
            Back to Top
            <div className="w-6 h-6 border border-[#2a2825] group-hover:border-[#f5e642] flex items-center justify-center transition-colors">
              <ArrowUp size={12} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
