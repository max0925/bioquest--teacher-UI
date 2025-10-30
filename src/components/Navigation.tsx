import React from 'react';
import { BeakerIcon } from 'lucide-react'; // 可删除这一行，如果不再用 BeakerIcon

export const Navigation = () => {
  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-[#0F3C4C]/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* ✅ 左侧 Logo 区域 */}
        <a href="/" className="flex items-center gap-2 group">
          <img
            src="/bio.png"
            alt="BioQuest Logo"
            className="w-10 h-10 object-contain"
          />
          <span className="text-xl font-bold text-[#0F3C4C] group-hover:text-[#00B386] transition-colors">
            BioQuest
          </span>
        </a>

        {/* 中间导航链接 */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#curriculum"
            className="text-[#0F3C4C]/70 hover:text-[#0F3C4C] transition-colors text-sm font-medium"
          >
            AI Curriculum Design
          </a>
          <a
            href="#arvr"
            className="text-[#0F3C4C]/70 hover:text-[#0F3C4C] transition-colors text-sm font-medium"
          >
            AR/VR Creator
          </a>
          <a
            href="#quiz"
            className="text-[#0F3C4C]/70 hover:text-[#0F3C4C] transition-colors text-sm font-medium"
          >
            Quiz & Insights
          </a>
          <a
            href="#community"
            className="text-[#0F3C4C]/70 hover:text-[#00B386] transition-colors text-sm font-semibold border border-[#00B386]/30 rounded-full px-3 py-1 hover:bg-[#00B386]/10"
          >
            Teacher Community
          </a>
        </div>

        {/* 右侧按钮 */}
        <div className="flex items-center gap-3">
          <button className="px-5 py-2 text-[#0F3C4C] hover:text-[#00B386] transition-colors font-medium text-sm">
            Login
          </button>
          <button className="px-6 py-2 bg-[#0F3C4C] text-white rounded-xl hover:bg-[#0F3C4C]/90 transition-all font-medium text-sm shadow-md hover:shadow-lg">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
};
