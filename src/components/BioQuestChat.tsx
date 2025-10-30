import React, { useState } from 'react';
import { SendIcon, SparklesIcon } from 'lucide-react';
import { FloatingCard } from './FloatingCard';
export const BioQuestChat = () => {
  const [hasStarted, setHasStarted] = useState(false);
  const handleStart = () => {
    setHasStarted(true);
  };
  return <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-6">
        {!hasStarted ? <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-[#00B386]/10 rounded-full flex items-center justify-center mb-4">
              <SparklesIcon className="text-[#00B386]" size={32} />
            </div>
            <h2 className="text-2xl font-semibold text-[#0F3C4C] mb-2">
              Start Designing Your Lesson
            </h2>
            <p className="text-[#0F3C4C]/60 max-w-md">
              Describe your lesson idea and let AI generate structured,
              science-backed learning experiences
            </p>
          </div> : <div className="space-y-6">
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-[#0F3C4C] flex items-center justify-center text-white font-medium flex-shrink-0">
                T
              </div>
              <div className="flex-1">
                <div className="bg-[#F6F9FB] rounded-2xl rounded-tl-sm px-4 py-3 border border-[#0F3C4C]/10">
                  <p className="text-[#0F3C4C]">
                    I want to teach photosynthesis to 7th graders. They struggle
                    with abstract concepts. How can I make it engaging?
                  </p>
                </div>
                <span className="text-xs text-[#0F3C4C]/50 mt-1 block">
                  Just now
                </span>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00B386] to-[#00B386]/80 flex items-center justify-center text-white flex-shrink-0">
                <SparklesIcon size={20} />
              </div>
              <div className="flex-1">
                <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 border border-[#00B386]/20 shadow-sm">
                  <p className="text-[#0F3C4C] mb-4">
                    Great question! I've designed a lesson using the 7E Learning
                    Cycle with scaffolding principles. Here's your structured
                    lesson plan:
                  </p>
                  <div className="space-y-3">
                    <FloatingCard title="Learning Goal" content="Students will model the photosynthesis process using their bodies to represent molecules and energy transfer" color="mint" />
                    <FloatingCard title="Principle: Scaffolding" content="Start with familiar concepts (eating food for energy) and gradually build to cellular energy production" color="teal" />
                    <FloatingCard title="Stage: Engage" content="Begin with a kinesthetic activity where students act as sunlight, water, and CO₂ molecules entering a 'plant cell'" color="blue" />
                  </div>
                </div>
                <span className="text-xs text-[#0F3C4C]/50 mt-1 block">
                  Just now
                </span>
              </div>
            </div>
          </div>}
      </div>
      <div className="p-6 border-t border-[#0F3C4C]/10">
        <div className="flex gap-3 items-end">
          <textarea className="flex-1 resize-none rounded-xl border border-[#0F3C4C]/20 px-4 py-3 text-[#0F3C4C] placeholder:text-[#0F3C4C]/40 focus:outline-none focus:ring-2 focus:ring-[#00B386]/30 focus:border-[#00B386] bg-white" placeholder="Describe your lesson idea..." rows={3} onClick={!hasStarted ? handleStart : undefined} />
          <button className="w-12 h-12 rounded-xl bg-[#00B386] hover:bg-[#00B386]/90 text-white flex items-center justify-center transition-colors flex-shrink-0">
            <SendIcon size={20} />
          </button>
        </div>
      </div>
    </div>;
};