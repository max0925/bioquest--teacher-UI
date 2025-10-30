import React from 'react';
export const Footer = () => {
  return <footer className="bg-white/80 backdrop-blur-sm border-t border-[#0F3C4C]/10 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-sm text-[#0F3C4C]/60">
            <a href="#about" className="hover:text-[#00B386] transition-colors">
              About
            </a>
            <a href="#privacy" className="hover:text-[#00B386] transition-colors">
              Privacy
            </a>
            <a href="#contact" className="hover:text-[#00B386] transition-colors">
              Contact
            </a>
          </div>
          <p className="text-sm text-[#0F3C4C]/60">Powered by BioQuest</p>
        </div>
      </div>
    </footer>;
};