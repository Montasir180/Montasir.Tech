import React from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
// import SeeMyWork from './components/SeeMyWork';
import SkillsSection from './components/SkillsSection';
import CertificationSection from './components/CertificationSection';
import Contact from './components/ContactSection';
import ProjectSections from './components/ProjectSections';


const page = () => {
  return (
    
    <main>
     
     <Navbar />
      <div>
      <Hero />
      <About />
      {/* <SeeMyWork /> */}
      <ProjectSections />
      <SkillsSection />
      <CertificationSection />
     <Contact />
    </div>
    </main>
  );
};

export default page;