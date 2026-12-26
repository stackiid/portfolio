import { useCallback, useEffect, useState } from "react";
import Loader from "./components/common/Loader.jsx";
import Navbar from "./components/navigation/Navbar.jsx";
import ScrollDots from "./components/navigation/ScrollDots.jsx";
import Footer from "./components/common/Footer.jsx";
import CvModal from "./components/common/CvModal.jsx";
import Hero from "./sections/Hero/Hero.jsx";
import About from "./sections/About/About.jsx";
import Skills from "./sections/Skills/Skills.jsx";
import Experience from "./sections/Experience/Experience.jsx";
import Education from "./sections/Education/Education.jsx";
import Projects from "./sections/Projects/Projects.jsx";
import Certifications from "./sections/Certifications/Certifications.jsx";
import Collaboration from "./sections/Collaboration/Collaboration.jsx";
import Testimonials from "./sections/Testimonials/Testimonials.jsx";
import Contact from "./sections/Contact/Contact.jsx";

import { trackEvent } from "./utils/analytics.js";

// Keep the original loading animation, with a limit for stalled requests.
const HERO_GIVE_UP_MS = 3000;

export default function App() {
  const [heroSettled, setHeroSettled] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const handleHeroSettled = useCallback(() => setHeroSettled(true), []);

  function openCv() {
    setCvModalOpen(true);
    trackEvent("cv-open");
  }

  useEffect(() => {
    if (heroSettled) return;
    const timeout = setTimeout(handleHeroSettled, HERO_GIVE_UP_MS);
    return () => clearTimeout(timeout);
  }, [heroSettled, handleHeroSettled]);

  useEffect(() => {
    // Deep links can arrive before React has mounted the section.
    const section = document.getElementById(location.hash.slice(1));
    if (section?.matches("main section[id]"))
      section.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <Loader visible={!heroSettled} />
      <Navbar onDownloadCv={openCv} />
      <ScrollDots />
      <main>
        <Hero onImageSettled={handleHeroSettled} />
        <About onDownloadCv={openCv} />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Certifications />
        <Collaboration />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </>
  );
}
