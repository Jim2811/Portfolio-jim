import { useEffect } from 'react';
import { gsap } from 'gsap';
import useLenis from './hooks/useLenis';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import EducationExperience from './components/EducationExperience';
function App() {
  // Enable smooth scrolling
  useLenis();

  useEffect(() => {
    // GSAP animation for background elements
    gsap.fromTo('.bg-grid', 
      { opacity: 0 }, 
      { opacity: 1, duration: 2, ease: 'power2.out' }
    );

    gsap.fromTo('.bg-blur-1', 
      { scale: 0.8, opacity: 0 }, 
      { scale: 1, opacity: 1, duration: 3, ease: 'power2.out', delay: 0.5 }
    );

    gsap.fromTo('.bg-blur-2', 
      { scale: 0.8, opacity: 0 }, 
      { scale: 1, opacity: 1, duration: 3, ease: 'power2.out', delay: 1 }
    );
  }, []);

  return (
    <div className="theme-shell bg-[var(--bg)] text-[var(--text)] font-body transition-colors duration-500 min-h-screen flex flex-col overflow-x-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none bg-grid"></div>
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] pointer-events-none dark:bg-purple-900/20 bg-blur-1"></div>
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-[100px] pointer-events-none dark:bg-pink-900/20 bg-blur-2"></div>
      <Navbar />
      <main className="relative z-10 flex-grow flex flex-col">
        <Home />
        <About />
        <Skills />
        <EducationExperience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <CustomCursor />
    </div>
  );
}

export default App;
