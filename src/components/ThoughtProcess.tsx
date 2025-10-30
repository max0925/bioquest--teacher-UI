import React from 'react';
import { ArrowRightIcon, BrainIcon, BookOpenIcon, SparklesIcon, UsersIcon } from 'lucide-react';
export const ThoughtProcess = () => {
  const steps = [{
    icon: SparklesIcon,
    label: 'Prompt',
    description: 'Analyzing lesson request',
    color: 'bg-[#00B386]'
  }, {
    icon: BrainIcon,
    label: 'Learning Model Matched',
    description: '7E Cycle + Scaffolding',
    color: 'bg-[#0F3C4C]'
  }, {
    icon: BookOpenIcon,
    label: 'Narrative Generated',
    description: 'Structured lesson flow',
    color: 'bg-[#00B386]'
  }, {
    icon: UsersIcon,
    label: 'Embodied Learning Applied',
    description: 'Kinesthetic activities',
    color: 'bg-[#0F3C4C]'
  }];
  return <div className="h-full bg-white/60 backdrop-blur-md rounded-2xl shadow-lg border border-[#00B386]/20 p-6">
      <h2 className="text-xl font-semibold text-[#0F3C4C] mb-6 flex items-center gap-2">
        <BrainIcon size={24} className="text-[#00B386]" />
        AI Thought Process
      </h2>
      <div className="space-y-6">
        {steps.map((step, index) => {
        const Icon = step.icon;
        return <div key={index} className="relative">
              <div className="flex items-start gap-4">
                <div className={`${step.color} w-12 h-12 rounded-xl flex items-center justify-center text-white flex-shrink-0 shadow-md`}>
                  <Icon size={24} />
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="font-semibold text-[#0F3C4C] mb-1">
                    {step.label}
                  </h3>
                  <p className="text-sm text-[#0F3C4C]/60">
                    {step.description}
                  </p>
                </div>
              </div>
              {index < steps.length - 1 && <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-gradient-to-b from-[#00B386]/30 to-transparent h-6" />}
            </div>;
      })}
      </div>
      <div className="mt-8 p-4 bg-[#00B386]/5 rounded-xl border border-[#00B386]/20">
        <p className="text-xs text-[#0F3C4C]/70 leading-relaxed">
          <span className="font-semibold text-[#0F3C4C]">
            Learning Science Foundation:
          </span>{' '}
          This approach combines constructivist learning theory with embodied
          cognition research, ensuring deep conceptual understanding through
          active engagement.
        </p>
      </div>
    </div>;
};