import React from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { CreativeSection } from './components/CreativeSection';
import { CustomizerPanel } from './components/CustomizerPanel';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import type { SectionId } from './config/portfolio';
import { PortfolioProvider, usePortfolio } from './context/ThemeContext';

const SECTION_COMPONENTS: Record<SectionId, React.ComponentType> = {
  hero: HeroSection,
  about: AboutSection,
  skills: SkillsSection,
  projects: ProjectsSection,
  education: EducationSection,
  experience: AchievementsSection,
  creative: CreativeSection,
  contact: ContactSection,
};

function PortfolioShell() {
  const { sections } = usePortfolio();

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
      }}
    >
      <Navbar />
      <main id="main-content">
        {sections.map((sec) => {
          if (!sec.visible) return null;
          const Component = SECTION_COMPONENTS[sec.id];
          return <Component key={sec.id} />;
        })}
      </main>
      <Footer />
      <CustomizerPanel />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioProvider>
        <PortfolioShell />
      </PortfolioProvider>
    </MotionConfig>
  );
}

export default App;
