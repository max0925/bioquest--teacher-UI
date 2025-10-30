import React from 'react';
import { Navigation } from './Navigation';
import { HeroSection } from './HeroSection';
import { Footer } from './Footer';
export const BioQuestLanding = () => {
  return <div className="w-full min-h-screen bg-[#F6F9FB]">
      <Navigation />
      <HeroSection />
      <Footer />
    </div>;
};