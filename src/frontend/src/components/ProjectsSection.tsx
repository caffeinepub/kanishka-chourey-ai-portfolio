import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const projects = [
  {
    title: "Travel Website",
    description:
      "Full-stack travel booking platform with intuitive search, curated listings, and seamless booking features for the modern traveler.",
    image: "/assets/generated/project-travel.dim_600x340.jpg",
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "Healthcare IoT Management",
    description:
      "Smart health monitoring system using IoT sensors and a real-time dashboard for continuous patient data analytics and alerts.",
    image: "/assets/generated/project-healthcare.dim_600x340.jpg",
    tech: ["Python", "IoT", "TensorFlow", "React"],
  },
  {
    title: "Resume Parser",
    description:
      "AI-powered tool that intelligently extracts and structures resume data using advanced NLP techniques for faster hiring workflows.",
    image: "/assets/generated/project-resume.dim_600x340.jpg",
    tech: ["Python", "NLP", "Machine Learning"],
  },
  {
    title: "Cryptocurrency Analysis",
    description:
      "Real-time crypto market analysis platform with ML-driven price predictions, interactive charts, and portfolio tracking.",
    image: "/assets/generated/project-crypto.dim_600x340.jpg",
    tech: ["Python", "React", "ML", "API"],
  },
];

export default function ProjectsSection() {
  const [current, setCurrent] = useState(0);
  const total = projects.length;

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  const getVisible = () => {
    const indices: number[] = [];
    for (let i = 0; i < Math.min(3, total); i++) {
      indices.push((current + i) % total);
    }
    return indices;
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="section-subheading mb-3">What I've Built</p>
            <h2 className="section-heading">Featured Projects</h2>
            <div
              className="w-16 h-1 rounded-full mt-4"
              style={{ background: "linear-gradient(90deg, #4CC3FF, #2F8DFF)" }}
            />
          </motion.div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              data-ocid="projects.pagination_prev"
              onClick={prev}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{
                background: "rgba(28,38,52,0.8)",
                border: "1px solid rgba(58,71,86,0.6)",
                color: "#B7C0CB",
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              data-ocid="projects.pagination_next"
              onClick={next}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{
                background: "linear-gradient(135deg, #4CC3FF, #2F8DFF)",
                color: "#0B0F14",
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {getVisible().map((idx, position) => {
            const project = projects[idx];
            return (
              <motion.div
                key={`${idx}-${current}`}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4, delay: position * 0.1 }}
                data-ocid={`projects.item.${position + 1}`}
                className="glass-card rounded-2xl overflow-hidden group hover:scale-[1.02] transition-all duration-300"
                style={{
                  opacity: position === 2 ? 0.7 : 1,
                  boxShadow:
                    position === 0
                      ? "0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(76,195,255,0.15)"
                      : "0 8px 32px rgba(0,0,0,0.3)",
                }}
              >
                <div className="relative overflow-hidden h-44">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to bottom, transparent 50%, rgba(14,20,28,0.9) 100%)",
                    }}
                  />
                </div>

                <div className="p-5">
                  <h3
                    className="font-semibold text-base mb-2"
                    style={{ color: "#F2F5F8" }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: "#B7C0CB" }}
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-full font-medium"
                        style={{
                          background: "rgba(76,195,255,0.1)",
                          color: "#4CC3FF",
                          border: "1px solid rgba(76,195,255,0.2)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      data-ocid={`projects.item.${position + 1}.secondary_button`}
                      className="flex items-center gap-1.5 text-xs font-medium transition-colors"
                      style={{ color: "#8E98A6" }}
                    >
                      <Github size={14} />
                      Code
                    </button>
                    <button
                      type="button"
                      data-ocid={`projects.item.${position + 1}.primary_button`}
                      className="flex items-center gap-1.5 text-xs font-medium"
                      style={{ color: "#4CC3FF" }}
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {projects.map((project, i) => (
            <button
              type="button"
              key={project.title}
              data-ocid="projects.tab"
              onClick={() => setCurrent(i)}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === current ? "24px" : "8px",
                height: "8px",
                background:
                  i === current
                    ? "linear-gradient(90deg, #4CC3FF, #2F8DFF)"
                    : "rgba(58,71,86,0.7)",
                boxShadow:
                  i === current ? "0 0 8px rgba(76,195,255,0.5)" : "none",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
