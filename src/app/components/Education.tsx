import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const timeline = [
  {
    period: "2023 — 2024",
    title: "HSC Board",
    org: "Maharashtra State Board",
    detail: "Completed Higher Secondary Certificate with strong academics, building a solid foundation in science and mathematics.",
    tag: "Completed",
  },
  {
    period: "2024 — 2028",
    title: "B.E. Computer Engineering",
    org: "D J Sanghvi College of Engineering, Mumbai",
    detail: "Pursuing Bachelor of Engineering in Computer Engineering. Achieved SEM 1: 9.3 and SEM 2: 9.55 CGPA.",
    tag: "Ongoing",
    highlight: true,
  },
];

const semData = [
  { sem: "SEM 1", score: 9.3, max: 10 },
  { sem: "SEM 2", score: 9.55, max: 10 },
];

export function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" className="bg-[#0f0e0c] py-24 relative overflow-hidden">
      {/* Section number watermark */}
      <div className="absolute top-12 right-8 text-[#171614] text-[8rem] select-none pointer-events-none" style={{ fontWeight: 900, lineHeight: 1 }}>
        05
      </div>

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="text-[#f5e642] text-xs tracking-[0.3em] uppercase" style={{ fontWeight: 700 }}>05 /</span>
          <span className="text-[#6b6860] text-xs tracking-[0.2em] uppercase">Education</span>
          <div className="flex-1 h-px bg-[#2a2825]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[clamp(2.5rem,6vw,5rem)] text-[#e8e6e0] leading-none mb-16"
          style={{ fontWeight: 900 }}
        >
          MY<br />
          <span style={{ color: "transparent", WebkitTextStroke: "2px #f5e642" }}>JOURNEY</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Timeline */}
          <div className="space-y-0">
            {timeline.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                className={`relative pl-8 pb-12 last:pb-0 border-l ${item.highlight ? "border-[#f5e642]" : "border-[#2a2825]"}`}
              >
                {/* Dot */}
                <div className={`absolute -left-[5px] top-1 w-2.5 h-2.5 ${item.highlight ? "bg-[#f5e642]" : "bg-[#2a2825] border border-[#6b6860]"}`} />

                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[#f5e642] text-xs tracking-widest uppercase" style={{ fontWeight: 700 }}>
                    {item.period}
                  </span>
                  <span className={`text-xs px-2 py-0.5 tracking-widest uppercase ${item.highlight ? "bg-[#f5e642] text-[#0c0b09]" : "border border-[#2a2825] text-[#6b6860]"}`}>
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-[#e8e6e0] text-xl mb-1" style={{ fontWeight: 700 }}>
                  {item.title}
                </h3>
                <p className="text-[#f5e642]/70 text-sm mb-3">{item.org}</p>
                <p className="text-[#6b6860] text-sm leading-relaxed">{item.detail}</p>
              </motion.div>
            ))}
          </div>

          {/* Academic Performance */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-[#6b6860] text-xs tracking-[0.3em] uppercase mb-8"
            >
              Academic Performance
            </motion.h3>

            {semData.map((s, i) => (
              <motion.div
                key={s.sem}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.15 }}
                className="mb-10"
              >
                <div className="flex items-end justify-between mb-4">
                  <span className="text-[#e8e6e0] text-sm tracking-widest uppercase">{s.sem}</span>
                  <span className="text-[#f5e642] text-4xl" style={{ fontWeight: 900 }}>{s.score}</span>
                </div>

                {/* Visual bar - horizontal segments */}
                <div className="flex gap-1">
                  {Array.from({ length: 20 }).map((_, idx) => {
                    const filled = (s.score / s.max) * 20;
                    return (
                      <motion.div
                        key={idx}
                        initial={{ scaleY: 0 }}
                        animate={inView ? { scaleY: 1 } : {}}
                        transition={{
                          duration: 0.3,
                          delay: 0.6 + i * 0.15 + idx * 0.03,
                          ease: "easeOut",
                        }}
                        className={`flex-1 h-8 origin-bottom ${idx < filled ? "bg-[#f5e642]" : "bg-[#1a1917]"}`}
                      />
                    );
                  })}
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-[#2a2825] text-xs">0.0</span>
                  <span className="text-[#2a2825] text-xs">10.0</span>
                </div>
              </motion.div>
            ))}

            {/* Trend box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="border border-[#f5e642]/30 bg-[#f5e642]/5 p-6"
            >
              <div className="text-[#f5e642] text-xs tracking-[0.2em] uppercase mb-1" style={{ fontWeight: 700 }}>
                Upward Trend ↑
              </div>
              <div className="text-[#6b6860] text-sm">
                Improved by <span className="text-[#f5e642]">+0.25</span> from SEM 1 to SEM 2
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
