import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowDownRight, Mail, Phone, MapPin } from "lucide-react";

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const words = ["Engineer.", "Builder.", "Thinker.", "Creator."];
  const [currentWord, setCurrentWord] = useState<number>(0);

  // cycle through words every 2.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#0c0b09] overflow-hidden flex flex-col"
    >
      {/* Grid lines background */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(#f5e642 1px, transparent 1px), linear-gradient(90deg, #f5e642 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Diagonal accent bar */}
      <div className="absolute top-0 right-0 w-1 h-full bg-[#f5e642]/20" />

      {/* Floating label top-right */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 }}
        className="absolute top-28 right-8 md:right-16 hidden md:flex flex-col items-end gap-1"
      >
        <span className="text-[#6b6860] text-xs tracking-widest uppercase">Based In</span>
        <span className="text-[#e8e6e0] text-sm flex items-center gap-1">
          <MapPin size={11} className="text-[#f5e642]" /> Mumbai, India
        </span>
      </motion.div>

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        {/* Top row tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-10"
        >
          <div className="w-8 h-px bg-[#f5e642]" />
          <span className="text-[#f5e642] text-xs tracking-[0.3em] uppercase">
            Computer Engineering Student
          </span>
        </motion.div>

        {/* Big name heading */}
        <div className="overflow-hidden mb-2">
          <motion.h1
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(4rem,12vw,9rem)] text-[#e8e6e0] leading-none tracking-tight"
            style={{ fontWeight: 900 }}
          >
            DHRUV
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-8">
          <motion.h1
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(4rem,12vw,9rem)] leading-none tracking-tight"
            style={{ fontWeight: 900, color: "transparent", WebkitTextStroke: "2px #f5e642" }}
          >
            SONI
          </motion.h1>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="w-full h-px bg-[#2a2825] origin-left mb-8"
        />

        {/* rotating descriptor */}
        <motion.p
          key={currentWord}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-[#f5e642] text-xl tracking-wide mb-8"
        >
          {words[currentWord]}
        </motion.p>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-[#6b6860] max-w-md leading-relaxed"
          >
            An enthusiastic CE student at{" "}
            <span className="text-[#e8e6e0]">D J Sanghvi College of Engineering</span>,
            combining creativity and logic to build impactful software solutions.
            SEM CGPA:{" "}
            <span className="text-[#f5e642]">9.55</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => scrollTo("projects")}
              className="group flex items-center gap-2 px-7 py-3.5 bg-[#f5e642] text-[#0c0b09] text-sm tracking-widest uppercase hover:bg-[#e8e6e0] transition-colors"
              style={{ fontWeight: 700 }}
            >
              View Work
              <ArrowDownRight size={16} className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="flex items-center gap-2 px-7 py-3.5 border border-[#2a2825] text-[#6b6860] text-sm tracking-widest uppercase hover:border-[#f5e642] hover:text-[#f5e642] transition-all"
            >
              Contact
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom marquee strip */}
      <div className="border-t border-[#2a2825] bg-[#0c0b09] overflow-hidden py-3">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex items-center gap-12 whitespace-nowrap"
        >
          {Array(6).fill(["COMPUTER ENGINEERING", "D J SANGHVI", "MUMBAI", "CGPA 9.55", "PROBLEM SOLVER", "TEAM PLAYER"]).flat().map((item, i) => (
            <span key={i} className="flex items-center gap-8">
              <span className="text-[#2a2825] text-xs tracking-[0.3em] uppercase">{item}</span>
              <span className="text-[#f5e642] text-xs">✦</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Contact quick links bottom-left */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-16 left-6 hidden md:flex flex-col gap-2"
      >
        {[
          { icon: <Mail size={12} />, text: "dhruvsoni172006@gmail.com", href: "mailto:dhruvsoni172006@gmail.com" },
          { icon: <Phone size={12} />, text: "+91 7710989533", href: "tel:7710989533" },
        ].map((item) => (
          <a key={item.text} href={item.href} className="flex items-center gap-2 text-[#6b6860] text-xs hover:text-[#f5e642] transition-colors">
            <span className="text-[#f5e642]">{item.icon}</span>
            {item.text}
          </a>
        ))}
      </motion.div>
    </section>
  );
}
