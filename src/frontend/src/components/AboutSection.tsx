import { Brain, Code2, GraduationCap, Zap } from "lucide-react";
import { motion } from "motion/react";

const highlights = [
  { icon: GraduationCap, label: "Education", value: "B.Tech CSE (AI)" },
  { icon: Code2, label: "Languages", value: "Python, JS, C++" },
  { icon: Brain, label: "Speciality", value: "AI & Machine Learning" },
  { icon: Zap, label: "Projects", value: "4+ Completed" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-subheading mb-3">Who I Am</p>
            <h2 className="section-heading mb-6">About Me</h2>
            <div
              className="w-16 h-1 rounded-full mb-8"
              style={{ background: "linear-gradient(90deg, #4CC3FF, #2F8DFF)" }}
            />

            <div
              className="flex flex-col gap-4 text-sm leading-relaxed"
              style={{ color: "#B7C0CB" }}
            >
              <p>
                I'm{" "}
                <span className="text-cyan-glow font-semibold">
                  Kanishka Chourey
                </span>
                , a passionate AI Software Developer and B.Tech Computer Science
                Engineering student with a focus on Artificial Intelligence.
              </p>
              <p>
                My journey in technology is driven by a deep curiosity about how
                machines can learn and solve complex problems. From building
                intelligent resume parsers to IoT-powered healthcare systems, I
                blend software engineering with AI to create meaningful
                solutions.
              </p>
              <p>
                When I'm not coding, I explore the latest research in Machine
                Learning, contribute to open-source projects, and analyze crypto
                market patterns — because data tells fascinating stories.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card rounded-xl p-4 flex items-center gap-3"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "rgba(76,195,255,0.1)",
                      border: "1px solid rgba(76,195,255,0.2)",
                    }}
                  >
                    <item.icon size={16} color="#4CC3FF" />
                  </div>
                  <div>
                    <div className="text-xs" style={{ color: "#8E98A6" }}>
                      {item.label}
                    </div>
                    <div
                      className="text-xs font-semibold mt-0.5"
                      style={{ color: "#F2F5F8" }}
                    >
                      {item.value}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            id="contact"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { Loader2, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAddContact } from "../hooks/useQueries";

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const { mutate, isPending, isSuccess } = useAddContact();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    mutate(form, {
      onSuccess: () => {
        toast.success("Message sent! I'll get back to you soon.");
        setForm({ name: "", email: "", message: "" });
      },
      onError: () => toast.error("Failed to send message. Please try again."),
    });
  };

  const inputStyle = {
    background: "rgba(28,38,52,0.6)",
    border: "1px solid rgba(58,71,86,0.5)",
    borderRadius: "12px",
    padding: "12px 16px",
    color: "#F2F5F8",
    fontSize: "14px",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
  };

  return (
    <div className="glass-card rounded-2xl p-8" data-ocid="contact.panel">
      <p className="section-subheading mb-3">Get In Touch</p>
      <h3 className="section-heading text-2xl mb-2">Contact Me</h3>
      <div
        className="w-12 h-1 rounded-full mb-6"
        style={{ background: "linear-gradient(90deg, #4CC3FF, #2F8DFF)" }}
      />
      <p className="text-sm mb-6" style={{ color: "#B7C0CB" }}>
        Have a project in mind or want to collaborate? Let's talk!
      </p>

      {isSuccess ? (
        <div data-ocid="contact.success_state" className="text-center py-8">
          <div className="text-4xl mb-3">🎉</div>
          <div className="font-semibold" style={{ color: "#4CC3FF" }}>
            Message Sent!
          </div>
          <div className="text-sm mt-1" style={{ color: "#B7C0CB" }}>
            I'll respond within 24 hours.
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className="text-xs font-medium block mb-1.5"
              style={{ color: "#8E98A6" }}
            >
              Name
            </label>
            <input
              id="contact-name"
              data-ocid="contact.input"
              type="text"
              placeholder="Your full name"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              style={inputStyle}
              onFocus={(e) => {
                e.target.style.borderColor = "rgba(76,195,255,0.5)";
                e.target.style.boxShadow = "0 0 0 3px rgba(76,195,255,0.1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(58,71,86,0.5)";
                e.target.style.boxShadow = "none";
              }}
              required
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="text-xs font-medium block mb-1.5"
              style={{ color: "#8E98A6" }}
            >
              Email
            </label>
            <input
              id="contact-email"
              data-ocid="contact.input"
              type="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={(e) =>
                setForm((p) => ({ ...p, email: e.target.value }))
              }
              style={inputStyle}
              onFocus={(e) => {
                e.target.style.borderColor = "rgba(76,195,255,0.5)";
                e.target.style.boxShadow = "0 0 0 3px rgba(76,195,255,0.1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(58,71,86,0.5)";
                e.target.style.boxShadow = "none";
              }}
              required
            />
          </div>
          <div>
            <label
              htmlFor="contact-message"
              className="text-xs font-medium block mb-1.5"
              style={{ color: "#8E98A6" }}
            >
              Message
            </label>
            <textarea
              id="contact-message"
              data-ocid="contact.textarea"
              placeholder="Tell me about your project..."
              rows={4}
              value={form.message}
              onChange={(e) =>
                setForm((p) => ({ ...p, message: e.target.value }))
              }
              style={{ ...inputStyle, resize: "none" }}
              onFocus={(e) => {
                e.target.style.borderColor = "rgba(76,195,255,0.5)";
                e.target.style.boxShadow = "0 0 0 3px rgba(76,195,255,0.1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(58,71,86,0.5)";
                e.target.style.boxShadow = "none";
              }}
              required
            />
          </div>
          <button
            data-ocid="contact.submit_button"
            type="submit"
            disabled={isPending}
            className="btn-primary flex items-center justify-center gap-2 mt-2"
          >
            {isPending ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Sending...
              </>
            ) : (
              <>
                <Send size={16} /> Send Message
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
