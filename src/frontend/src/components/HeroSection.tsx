import { motion } from "motion/react";

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center hex-pattern"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(11,15,20,0.8) 100%)",
        }}
      />
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(76,195,255,0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(47,141,255,0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="container mx-auto px-4 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="section-subheading mb-3"
              >
                👋 Hello, I'm
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-bold leading-tight"
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                  color: "#F2F5F8",
                  letterSpacing: "-0.02em",
                }}
              >
                Kanishka <span className="text-cyan-glow">Chourey</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-2 uppercase tracking-widest font-semibold"
                style={{
                  fontSize: "clamp(1rem, 2vw, 1.25rem)",
                  color: "#4CC3FF",
                }}
              >
                AI Software Developer
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-base leading-relaxed max-w-lg"
              style={{ color: "#B7C0CB" }}
            >
              B.Tech CSE student specializing in Artificial Intelligence. I
              build intelligent systems, beautiful interfaces, and data-driven
              applications that solve real-world problems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <button
                type="button"
                data-ocid="hero.primary_button"
                onClick={() => scrollTo("projects")}
                className="btn-primary font-semibold"
              >
                View Projects
              </button>
              <button
                type="button"
                data-ocid="hero.secondary_button"
                className="btn-secondary font-semibold"
              >
                Download Resume
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex gap-8 pt-4"
            >
              {[
                { value: "4+", label: "Projects" },
                { value: "8+", label: "Technologies" },
                { value: "AI", label: "Focused" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-cyan-glow">
                    {stat.value}
                  </div>
                  <div className="text-xs" style={{ color: "#8E98A6" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div
                className="w-72 h-72 md:w-80 md:h-80 rounded-full flex items-center justify-center animate-float"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(76,195,255,0.2) 0%, rgba(47,141,255,0.1) 100%)",
                  boxShadow:
                    "0 0 60px rgba(76,195,255,0.3), 0 0 120px rgba(76,195,255,0.1), inset 0 0 60px rgba(76,195,255,0.05)",
                  border: "2px solid rgba(76,195,255,0.3)",
                }}
              >
                <div
                  className="w-60 h-60 rounded-full overflow-hidden animate-pulse-ring"
                  style={{
                    border: "4px solid rgba(76,195,255,0.6)",
                    boxShadow: "0 0 30px rgba(76,195,255,0.4)",
                  }}
                >
                  <img
                    src="/assets/generated/profile-kc-transparent.dim_400x400.png"
                    alt="Kanishka Chourey"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div
                className="absolute -top-4 -right-4 w-20 h-20 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(76,195,255,0.3) 0%, transparent 70%)",
                  filter: "blur(8px)",
                }}
              />
              <div
                className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(47,141,255,0.3) 0%, transparent 70%)",
                  filter: "blur(8px)",
                }}
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, type: "spring" }}
                className="absolute -right-4 top-1/4 glass-card rounded-xl px-3 py-2"
              >
                <div className="text-xs" style={{ color: "#8E98A6" }}>
                  Status
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div
                    className="w-2 h-2 rounded-full bg-green-400"
                    style={{ boxShadow: "0 0 6px rgba(74,222,128,0.8)" }}
                  />
                  <span
                    className="text-xs font-semibold"
                    style={{ color: "#F2F5F8" }}
                  >
                    Open to Work
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, type: "spring" }}
                className="absolute -left-8 bottom-1/4 glass-card rounded-xl px-3 py-2"
              >
                <div className="text-xs" style={{ color: "#8E98A6" }}>
                  Focus
                </div>
                <div className="text-xs font-semibold mt-0.5 text-cyan-glow">
                  AI & ML
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex flex-col items-center gap-2 mt-16 cursor-pointer"
          onClick={() => scrollTo("skills")}
        >
          <span className="text-xs" style={{ color: "#8E98A6" }}>
            Scroll to explore
          </span>
          <div
            className="w-6 h-10 rounded-full border flex items-start justify-center pt-1.5"
            style={{ borderColor: "rgba(76,195,255,0.3)" }}
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "#4CC3FF" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
