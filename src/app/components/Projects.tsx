import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";

const IMG_PORTFOLIO = "https://images.unsplash.com/photo-1649451844813-3130d6f42f8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZyUyMHByb2plY3QlMjBsYXB0b3B8ZW58MXx8fHwxNzcyMzg5NDc5fDA&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_CODE = "https://images.unsplash.com/photo-1753998943413-8cba1b923c0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RlJTIwc2NyZWVuJTIwZGFyayUyMG1vbml0b3IlMjBwcm9ncmFtbWluZ3xlbnwxfHx8fDE3NzIzODk4NjF8MA&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_ABS = "https://images.unsplash.com/photo-1764303017769-048761587a91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdlb21ldHJpYyUyMG5lb24lMjB5ZWxsb3clMjBvcmFuZ2UlMjBhcnR8ZW58MXx8fHwxNzcyMzg5ODYxfDA&ixlib=rb-4.1.0&q=80&w=1080";

const projects = [
  {
    num: "01",
    title: "Personal Portfolio Website",
    category: "Web Dev",
    year: "2024",
    tech: ["HTML", "CSS", "Responsive Design"],
    desc: "A personal portfolio website showcasing academic background, technical skills, and projects. Designed with simplicity and aesthetic presentation, with smooth navigation and responsive layouts for all screen sizes.",
    image: IMG_PORTFOLIO,
  },
  {
    num: "02",
    title: "Responsive Web Layouts",
    category: "UI / CSS",
    year: "2024",
    tech: ["HTML5", "CSS3", "Flexbox", "Grid"],
    desc: "Developed fully responsive web layouts using modern CSS techniques including Flexbox and Grid. Focused on cross-browser compatibility and mobile-first design approach with accessibility best practices.",
    image: IMG_CODE,
  },
  {
    num: "03",
    title: "Academic Showcase Platform",
    category: "Design + Dev",
    year: "2025",
    tech: ["HTML", "CSS", "JavaScript"],
    desc: "An academic showcase website displaying coursework, projects, and achievements from the Computer Engineering program. Clean and professional design suitable for academic and professional audiences.",
    image: IMG_ABS,
  },
];

export function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="projects" className="bg-[#0f0e0c] py-24 relative overflow-hidden">
      {/* Section number watermark */}
      <div className="absolute top-12 right-8 text-[#171614] text-[8rem] select-none pointer-events-none" style={{ fontWeight: 900, lineHeight: 1 }}>
        03
      </div>

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="text-[#f5e642] text-xs tracking-[0.3em] uppercase" style={{ fontWeight: 700 }}>03 /</span>
          <span className="text-[#6b6860] text-xs tracking-[0.2em] uppercase">My Work</span>
          <div className="flex-1 h-px bg-[#2a2825]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16"
        >
          <h2 className="text-[clamp(2.5rem,6vw,5rem)] text-[#e8e6e0] leading-none" style={{ fontWeight: 900 }}>
            FEATURED<br />
            <span style={{ color: "transparent", WebkitTextStroke: "2px #f5e642" }}>PROJECTS</span>
          </h2>
          <p className="text-[#6b6860] max-w-xs text-sm leading-relaxed md:text-right">
            Academic & personal projects built with focus on clean code and user experience.
          </p>
        </motion.div>

        {/* Project List */}
        <div className="space-y-0">
          {projects.map((project, i) => (
            <motion.div
              key={project.num}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="group border-b border-[#2a2825] last:border-b-0"
            >
              <div className="py-8 flex flex-col md:flex-row md:items-center gap-6 relative overflow-hidden cursor-pointer">
                {/* Hover background fill */}
                <motion.div
                  animate={{ scaleX: hovered === i ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="absolute inset-0 bg-[#f5e642]/5 origin-left pointer-events-none"
                />

                {/* Number */}
                <span
                  className="text-[#2a2825] text-xl shrink-0 transition-colors duration-300 group-hover:text-[#f5e642]"
                  style={{ fontWeight: 700, minWidth: "3rem" }}
                >
                  {project.num}
                </span>

                {/* Main info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-3 mb-2">
                    <h3
                      className="text-[#e8e6e0] text-xl md:text-2xl transition-colors duration-300 group-hover:text-[#f5e642]"
                      style={{ fontWeight: 700 }}
                    >
                      {project.title}
                    </h3>
                    <span className="text-[#6b6860] text-xs tracking-widest uppercase border border-[#2a2825] px-2 py-0.5 group-hover:border-[#f5e642]/30 transition-colors">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-[#6b6860] text-sm leading-relaxed max-w-xl">
                    {project.desc}
                  </p>
                </div>

                {/* Tech & Year */}
                <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
                  <span className="text-[#6b6860] text-xs">{project.year}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span key={t} className="text-[#6b6860] text-xs px-2 py-0.5 bg-[#1a1917]">{t}</span>
                    ))}
                  </div>
                </div>

                {/* Arrow icon */}
                <div className="shrink-0 flex gap-3">
                  <a
                    href="#"
                    className="w-10 h-10 border border-[#2a2825] flex items-center justify-center text-[#6b6860] hover:border-[#f5e642] hover:text-[#f5e642] transition-all"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink size={15} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 border border-[#2a2825] flex items-center justify-center text-[#6b6860] hover:border-[#f5e642] hover:text-[#f5e642] transition-all"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Github size={15} />
                  </a>
                </div>
              </div>

              {/* Expand: image on hover row */}
              <motion.div
                animate={{
                  height: hovered === i ? "220px" : "0px",
                  opacity: hovered === i ? 1 : 0,
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="pb-8">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-52 object-cover grayscale brightness-50"
                  />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
