import { MotionConfig } from 'motion/react';
import Header from './Component/Header';
import HeroSection from './Component/HeroSection/HeroSection';
import AboutSection from './Component/AboutSection';
import SkillsSection from './Component/SkillsSection';
import ExperienceSection from './Component/ExperienceSection';
import Portfolio from './Component/Portfolio';
import Contact from './Component/Contact';
import Footer from './Component/Footer';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#about">Skip to content</a>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
