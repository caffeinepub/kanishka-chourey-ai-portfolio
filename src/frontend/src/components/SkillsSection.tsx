import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const skills = [
  { name: "Python", percent: 90, icon: "🐍", category: "Language" },
  { name: "JavaScript", percent: 85, icon: "⚡", category: "Language" },
  { name: "React / Next.js", percent: 80, icon: "⚛️", category: "Framework" },
  { name: "C / C++", percent: 75, icon: "⚙️", category: "Language" },
  { name: "Machine Learning", percent: 78, icon: "🧠", category: "AI/ML" },
  { name: "TypeScript", percent: 72, icon: "📘", category: "Language" },
  { name: "Node.js", percent: 70, icon: "🟢", category: "Backend" },
  { name: "MongoDB", percent: 68, icon: "🍃", category: "Database" },
];

function SkillCard({
  skill,
  index,
}: { skill: (typeof skills)[0]; index: number }) {
  const [progress, setProgress] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => setProgress(skill.percent), 200);
      return () => clearTimeout(timer);
    }
  }, [visible, skill.percent]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-card rounded-2xl p-5 flex flex-col gap-3 hover:border-cyan-glow/30 transition-all duration-300 group"
      style={{ borderColor: "rgba(76,195,255,0.08)" }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
            style={{
              background: "rgba(76,195,255,0.1)",
              border: "1px solid rgba(76,195,255,0.2)",
            }}
          >
            {skill.icon}
          </div>
          <div>
            <div className="font-semibold text-sm" style={{ color: "#F2F5F8" }}>
              {skill.name}
            </div>
            <div className="text-xs" style={{ color: "#8E98A6" }}>
              {skill.category}
            </div>
          </div>
        </div>
        <span className="font-bold text-sm text-cyan-glow">
          {skill.percent}%
        </span>
      </div>
      <div
        className="h-1.5 rounded-full overflow-hidden"
        style={{ background: "rgba(58,71,86,0.5)" }}
      >
        <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="section-subheading mb-3">What I Know</p>
          <h2 className="section-heading">Core Competencies</h2>
          <div
            className="w-16 h-1 rounded-full mx-auto mt-4"
            style={{ background: "linear-gradient(90deg, #4CC3FF, #2F8DFF)" }}
          />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
