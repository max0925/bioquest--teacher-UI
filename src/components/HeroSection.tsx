import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { CoreToolsSection } from "./CoreToolsSection";
import {
  RefreshCwIcon,
  ImageIcon,
  BrainIcon,
  BoxIcon,
  SparklesIcon,
  BeakerIcon,
  BookOpenIcon,
  FlaskConicalIcon,
} from "lucide-react";

export const HeroSection = () => {
  const principles = [
    { icon: BoxIcon, label: "Scaffolding" },
    { icon: RefreshCwIcon, label: "7E Model" },
    { icon: ImageIcon, label: "Multimedia Principle" },
    { icon: BrainIcon, label: "Embodied Learning" },
  ];

  return (
    <section className="relative overflow-hidden bg-transparent min-h-[90vh] flex items-center">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute left-[10%] top-[20%] w-20 h-20 bg-[#FFE4D6] rounded-2xl rotate-12 flex items-center justify-center shadow-lg">
          <BeakerIcon className="text-[#FF8C42]" size={36} />
        </div>
        <div className="absolute left-[15%] top-[50%] w-16 h-16 bg-[#E8F5E9] rounded-full flex items-center justify-center shadow-md">
          <BookOpenIcon className="text-[#4CAF50]" size={28} />
        </div>
        <div className="absolute left-[8%] top-[70%] w-12 h-12 bg-[#FFF3E0] rounded-lg rotate-[-15deg] flex items-center justify-center">
          <SparklesIcon className="text-[#FF9800]" size={24} />
        </div>
        <div className="absolute right-[12%] top-[25%] w-24 h-24 bg-[#E3F2FD] rounded-2xl rotate-[-12deg] flex items-center justify-center shadow-lg">
          <FlaskConicalIcon className="text-[#2196F3]" size={40} />
        </div>
        <div className="absolute right-[10%] top-[60%] w-16 h-16 bg-[#F3E5F5] rounded-full flex items-center justify-center shadow-md">
          <BrainIcon className="text-[#9C27B0]" size={28} />
        </div>
        <div className="absolute right-[18%] top-[80%] w-14 h-14 bg-[#E0F2F1] rounded-lg rotate-12 flex items-center justify-center">
          <ImageIcon className="text-[#009688]" size={26} />
        </div>
      </div>

      {/* 主体内容 */}
      <div className="max-w-5xl mx-auto px-6 py-8 text-center relative z-20">
        {/* 主标题 */}
        <h1 className="relative text-[3rem] md:text-[4rem] font-bold text-[#0F3C4C] leading-tight mb-10 z-30">
          Empowering Teachers to Build{" "}
          <span className="text-[#00B386]">Immersive Learning Experiences</span>
          <br />
          <span className="inline-flex items-center justify-center mt-4">
            <span className="font-bold text-[#0F3C4C] mr-3">No</span>
            <RotatingText />
          </span>
        </h1>

        {/* 学习理论标签 */}
        <div className="flex flex-wrap justify-center gap-3 mt-6 mb-10 relative z-10">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-2 bg-white/70 backdrop-blur-sm px-4 py-2.5 rounded-full border border-[#0F3C4C]/10 shadow-sm hover:shadow-md transition-all hover:scale-105"
              >
                <Icon className="text-[#00B386]" size={16} />
                <span className="text-sm font-medium text-[#0F3C4C]">
                  {principle.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* 工具模块 */}
        <CoreToolsSection />
      </div>
    </section>
  );
};

// ✅ 动态文字：绿色框固定，仅内部文字上下切换
const RotatingText = () => {
  const texts = ["Code", "Barriers", "Limits"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setIndex((prev) => (prev + 1) % texts.length),
      2000
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative inline-flex items-center justify-center overflow-hidden align-middle z-50">
      {/* 固定绿色背景框 */}
      <div className="relative px-3 py-1 rounded-md bg-[#00B386] text-white font-bold text-[3rem] md:text-[4rem] w-[7ch] h-[1.2em] flex items-center justify-center shadow-lg">
        <AnimatePresence mode="wait">
          <motion.span
            key={texts[index]}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="absolute"
          >
            {texts[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
};
