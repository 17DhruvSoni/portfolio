import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const skillGroups = [
  {
    title: "Soft Skills",
    items: [
      { name: "Leadership", pct: 85 },
      { name: "Communication", pct: 90 },
      { name: "Teamwork", pct: 88 },
      { name: "Problem Solving", pct: 85 },
    ],
  },
  {
    title: "Professional",
    items: [
      { name: "Analytics", pct: 80 },
      { name: "Digital Marketing", pct: 75 },
      { name: "Innovation", pct: 82 },
      { name: "Collaboration", pct: 90 },
    ],
  },
  {
    title: "Technical",
    items: [
      { name: "HTML & CSS", pct: 88 },
      { name: "JavaScript", pct: 70 },
      { name: "Responsive Design", pct: 85 },
      { name: "UI / UX", pct: 78 },
    ],
  },
];

const allTags = [
  "Leadership", "Analytics", "Digital Marketing", "Teamwork",
  "Communication", "Problem Solving", "Innovation", "Collaboration",
  "HTML & CSS", "JavaScript", "Responsive Design", "UI / UX",
];

export function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="bg-[#0c0b09] py-24 relative overflow-hidden">
      {/* Section number watermark */}
      <div className="absolute top-12 right-8 text-[#1a1917] text-[8rem] select-none pointer-events-none" style={{ fontWeight: 900, lineHeight: 1 }}>
        04
      </div>

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="text-[#f5e642] text-xs tracking-[0.3em] uppercase" style={{ fontWeight: 700 }}>04 /</span>
          <span className="text-[#6b6860] text-xs tracking-[0.2em] uppercase">Skills</span>
          <div className="flex-1 h-px bg-[#2a2825]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[clamp(2.5rem,6vw,5rem)] text-[#e8e6e0] leading-none mb-16"
          style={{ fontWeight: 900 }}
        >
          WHAT I<br />
          <span style={{ color: "transparent", WebkitTextStroke: "2px #f5e642" }}>BRING</span>
        </motion.h2>

        {/* Tag cloud top */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-16"
        >
          {allTags.map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.3 + i * 0.04 }}
              whileHover={{ backgroundColor: "#f5e642", color: "#0c0b09" }}
              className="px-4 py-2 border border-[#2a2825] text-[#6b6860] text-sm cursor-default transition-all duration-200"
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>

        {/* Skill bar columns */}
        <div className="grid md:grid-cols-3 gap-0 border border-[#2a2825]">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + gi * 0.1 }}
              className="p-8 border-r border-[#2a2825] last:border-r-0"
            >
              <h3 className="text-[#f5e642] text-xs tracking-[0.3em] uppercase mb-8" style={{ fontWeight: 700 }}>
                {group.title}
              </h3>
              <div className="space-y-6">
                {group.items.map((item, ii) => (
                  <div key={item.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[#e8e6e0] text-sm">{item.name}</span>
                      <span className="text-[#6b6860] text-xs">{item.pct}%</span>
                    </div>
                    {/* Track */}
                    <div className="h-px bg-[#2a2825] relative">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${item.pct}%` } : {}}
                        transition={{ duration: 1.2, delay: 0.6 + gi * 0.1 + ii * 0.08, ease: "easeOut" }}
                        className="absolute top-0 left-0 h-px bg-[#f5e642]"
                      />
                      {/* End dot */}
                      <motion.div
                        initial={{ left: 0, opacity: 0 }}
                        animate={inView ? { left: `${item.pct}%`, opacity: 1 } : {}}
                        transition={{ duration: 1.2, delay: 0.6 + gi * 0.1 + ii * 0.08, ease: "easeOut" }}
                        className="absolute -top-1 w-2 h-2 bg-[#f5e642] -translate-x-1/2"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
