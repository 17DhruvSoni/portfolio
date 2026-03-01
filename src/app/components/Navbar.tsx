import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "home", num: "01" },
  { label: "About", href: "about", num: "02" },
  { label: "Projects", href: "projects", num: "03" },
  { label: "Skills", href: "skills", num: "04" },
  { label: "Education", href: "education", num: "05" },
  { label: "Contact", href: "contact", num: "06" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0c0b09]/95 backdrop-blur-sm border-b border-[#f5e642]/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => scrollTo("home")} className="group flex items-center gap-3">
          <div className="w-8 h-8 bg-[#f5e642] flex items-center justify-center">
            <span className="text-[#0c0b09] text-xs" style={{ fontWeight: 800 }}>DS</span>
          </div>
          <span className="text-[#e8e6e0] text-sm tracking-widest uppercase" style={{ fontWeight: 500 }}>
            Dhruv Soni
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="group flex items-center gap-1.5 text-[#6b6860] hover:text-[#e8e6e0] transition-colors duration-200"
            >
              <span className="text-[#f5e642] text-xs" style={{ fontWeight: 700 }}>{link.num}</span>
              <span className="text-xs tracking-widest uppercase">{link.label}</span>
            </button>
          ))}
          <button
            onClick={() => scrollTo("contact")}
            className="ml-4 px-5 py-2 border border-[#f5e642] text-[#f5e642] text-xs tracking-widest uppercase hover:bg-[#f5e642] hover:text-[#0c0b09] transition-all duration-200"
          >
            Hire Me
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-[#e8e6e0]" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0c0b09] border-t border-[#2a2825]"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="flex items-center gap-3 w-full text-left"
                >
                  <span className="text-[#f5e642] text-xs" style={{ fontWeight: 700 }}>{link.num}</span>
                  <span className="text-[#e8e6e0] text-sm tracking-widest uppercase">{link.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
