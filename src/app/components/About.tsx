import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const ABOUT_IMG = "https://images.unsplash.com/photo-1755436612165-56c6bfa5218b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGRldmVsb3BlciUyMHdvcmtzcGFjZSUyMG1pbmltYWwlMjBkZXNrfGVufDF8fHx8MTc3MjM4OTg1OHww&ixlib=rb-4.1.0&q=80&w=1080";

const stats = [
  { value: "9.55", label: "SEM 2 CGPA" },
  { value: "9.3", label: "SEM 1 CGPA" },
  { value: "2024", label: "Started CE" },
  { value: "8+", label: "Core Skills" },
];

export function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="bg-[#0c0b09] py-24 relative overflow-hidden">
      {/* Section number */}
      <div className="absolute top-12 right-8 text-[#1a1917] text-[8rem] select-none pointer-events-none" style={{ fontWeight: 900, lineHeight: 1 }}>
        02
      </div>

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-16"
        >
          <span className="text-[#f5e642] text-xs tracking-[0.3em] uppercase" style={{ fontWeight: 700 }}>02 /</span>
          <span className="text-[#6b6860] text-xs tracking-[0.2em] uppercase">About Me</span>
          <div className="flex-1 h-px bg-[#2a2825]" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden aspect-[4/5]">
              <img
                src={ABOUT_IMG}
                alt="About"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              {/* Yellow overlay corner */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-[#f5e642]" />
              <div className="absolute top-0 left-0 w-1 h-full bg-[#f5e642]" />
            </div>

            {/* Floating stats card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -bottom-8 -right-6 bg-[#f5e642] p-6 hidden md:block"
            >
              <div className="text-[#0c0b09] text-3xl" style={{ fontWeight: 900 }}>9.55</div>
              <div className="text-[#0c0b09]/70 text-xs tracking-widest uppercase">Latest CGPA</div>
            </motion.div>
          </motion.div>

          {/* Right content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="md:pt-8"
          >
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] text-[#e8e6e0] mb-6 leading-[1.1]" style={{ fontWeight: 800 }}>
              Building things that matter.
            </h2>

            <p className="text-[#6b6860] leading-relaxed mb-6">
              I'm an enthusiastic and self-motivated Computer Engineering student who enjoys
              combining creativity and logic to develop impactful software solutions. Adept at
              working in teams, learning quickly, and adapting to new challenges.
            </p>

            <p className="text-[#6b6860] leading-relaxed mb-10">
              Currently pursuing B.E. at{" "}
              <span className="text-[#e8e6e0]">D J Sanghvi College of Engineering</span>,
              Mumbai — expected graduation 2028.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-px bg-[#2a2825] border border-[#2a2825] mb-10">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-[#0c0b09] px-6 py-5">
                  <div className="text-[#f5e642] text-2xl mb-1" style={{ fontWeight: 800 }}>{stat.value}</div>
                  <div className="text-[#6b6860] text-xs tracking-widest uppercase">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Contact row */}
            <div className="space-y-2">
              {[
                { label: "Email", value: "dhruvsoni172006@gmail.com", href: "mailto:dhruvsoni172006@gmail.com" },
                { label: "Phone", value: "+91 7710989533", href: "tel:7710989533" },
                { label: "Location", value: "Mumbai, India", href: "#" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex items-center justify-between py-3 border-b border-[#1e1d1b] hover:border-[#f5e642]/30 transition-colors"
                >
                  <span className="text-[#6b6860] text-xs tracking-widest uppercase">{item.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#e8e6e0] text-sm group-hover:text-[#f5e642] transition-colors">{item.value}</span>
                    <ArrowUpRight size={12} className="text-[#f5e642] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
