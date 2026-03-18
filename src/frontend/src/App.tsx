import { Toaster } from "@/components/ui/sonner";
import AboutSection from "./components/AboutSection";
import ChatbotWidget from "./components/ChatbotWidget";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";

export default function App() {
  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(135deg, #0B0F14 0%, #0E141C 100%)",
      }}
    >
      <Navbar />
      <main>
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <AboutSection />
      </main>
      <Footer />
      <ChatbotWidget />
      <Toaster theme="dark" position="top-right" />
    </div>
  );
}
