import { useState, useRef } from "react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { Mail, Phone, MapPin, ArrowUpRight, Send } from "lucide-react";

export function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1400);
  };

  return (
    <section id="contact" className="bg-[#0c0b09] py-24 relative overflow-hidden">
      {/* Big text watermark */}
      <div className="absolute bottom-0 left-0 right-0 text-[#0f0e0c] text-[8vw] select-none pointer-events-none leading-none overflow-hidden" style={{ fontWeight: 900 }}>
        CONTACT ME
      </div>

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="text-[#f5e642] text-xs tracking-[0.3em] uppercase" style={{ fontWeight: 700 }}>06 /</span>
          <span className="text-[#6b6860] text-xs tracking-[0.2em] uppercase">Get In Touch</span>
          <div className="flex-1 h-px bg-[#2a2825]" />
        </motion.div>

        {/* Big CTA heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-16"
        >
          <h2 className="text-[clamp(3rem,8vw,7rem)] text-[#e8e6e0] leading-none" style={{ fontWeight: 900 }}>
            LET'S<br />
            <span style={{ color: "transparent", WebkitTextStroke: "2px #f5e642" }}>CONNECT</span>
          </h2>
          <p className="text-[#6b6860] mt-4 max-w-lg">
            Open to internships, collaborations, and interesting projects.
            Drop a message — I'll get back to you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-0"
          >
            {[
              { icon: <Mail size={16} />, label: "Email", value: "dhruvsoni172006@gmail.com", href: "mailto:dhruvsoni172006@gmail.com" },
              { icon: <Phone size={16} />, label: "Phone", value: "+91 7710989533", href: "tel:7710989533" },
              { icon: <MapPin size={16} />, label: "Location", value: "Mumbai, Maharashtra, India", href: "#" },
            ].map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                className="group flex items-center justify-between py-6 border-b border-[#2a2825] hover:border-[#f5e642]/40 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-[#2a2825] group-hover:border-[#f5e642] group-hover:bg-[#f5e642]/10 flex items-center justify-center text-[#6b6860] group-hover:text-[#f5e642] transition-all">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[#6b6860] text-xs tracking-widest uppercase mb-0.5">{item.label}</div>
                    <div className="text-[#e8e6e0] text-sm group-hover:text-[#f5e642] transition-colors">{item.value}</div>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-[#2a2825] group-hover:text-[#f5e642] transition-colors" />
              </motion.a>
            ))}

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-8 flex items-center gap-3"
            >
              <div className="w-2 h-2 bg-[#22c55e] animate-pulse" />
              <span className="text-[#6b6860] text-sm">
                Available for internships & freelance work
              </span>
            </motion.div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full border border-[#f5e642]/30 bg-[#f5e642]/5 p-12 flex flex-col items-center justify-center text-center gap-4"
              >
                <div className="w-14 h-14 bg-[#f5e642] flex items-center justify-center">
                  <Send size={22} className="text-[#0c0b09]" />
                </div>
                <h3 className="text-[#e8e6e0] text-xl" style={{ fontWeight: 700 }}>Message Sent!</h3>
                <p className="text-[#6b6860] text-sm">I'll get back to you shortly.</p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }); }}
                  className="mt-4 text-[#f5e642] text-xs tracking-widest uppercase border border-[#f5e642]/30 px-6 py-2 hover:bg-[#f5e642]/10 transition-colors"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { id: "name", label: "Your Name", type: "text", placeholder: "Dhruv Soni" },
                  { id: "email", label: "Email Address", type: "email", placeholder: "you@example.com" },
                ].map((field) => (
                  <div key={field.id}>
                    <label className="text-[#6b6860] text-xs tracking-widest uppercase block mb-2">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      required
                      placeholder={field.placeholder}
                      value={(form as any)[field.id]}
                      onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                      className="w-full bg-transparent border border-[#2a2825] text-[#e8e6e0] px-4 py-3 text-sm placeholder-[#3a3835] focus:outline-none focus:border-[#f5e642] transition-colors"
                    />
                  </div>
                ))}

                <div>
                  <label className="text-[#6b6860] text-xs tracking-widest uppercase block mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-transparent border border-[#2a2825] text-[#e8e6e0] px-4 py-3 text-sm placeholder-[#3a3835] focus:outline-none focus:border-[#f5e642] transition-colors resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ backgroundColor: "#e8e6e0" }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-[#f5e642] text-[#0c0b09] py-4 text-sm tracking-widest uppercase flex items-center justify-center gap-2 disabled:opacity-60 transition-colors"
                  style={{ fontWeight: 700 }}
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[#0c0b09]/30 border-t-[#0c0b09] rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <ArrowUpRight size={16} />
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
