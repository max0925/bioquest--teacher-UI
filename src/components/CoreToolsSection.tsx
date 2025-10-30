import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { SparklesIcon, BoxIcon, BarChart3Icon } from "lucide-react";

export const CoreToolsSection = () => {
  const spring = { damping: 18, stiffness: 120, mass: 0.6 };

  const tools = [
    {
      icon: SparklesIcon,
      title: "AI Curriculum Design",
      description: "Generate lesson plans and multimedia content in seconds.",
      color: "bg-[#E8F5E9]",
      iconColor: "text-[#4CAF50]",
      link: "/teacher/curriculum",
    },
    {
      icon: BoxIcon,
      title: "AR/VR Lesson Creator",
      description: "Turn ideas into immersive learning environments.",
      color: "bg-[#E3F2FD]",
      iconColor: "text-[#2196F3]",
      link: "/teacher/ar-vr",
    },
    {
      icon: BarChart3Icon,
      title: "Quiz & Student Insights",
      description:
        "Automatically generate quizzes and visualize learning patterns.",
      color: "bg-[#F3E5F5]",
      iconColor: "text-[#9C27B0]",
      link: "/teacher/quiz",
    },
  ];

  return (
    // 上移整体位置
    <section className="mt-8 md:mt-12 mb-16 py-6 bg-transparent">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 place-items-center">
        {tools.map((tool, index) => {
          const Icon = tool.icon;
          const ref = useRef<HTMLAnchorElement>(null);
          const rotateX = useMotionValue(0);
          const rotateY = useMotionValue(0);
          const scale = useSpring(1, spring);

          const handleMouseMove = (e: React.MouseEvent) => {
            if (!ref.current) return;
            const rect = ref.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const midX = rect.width / 2;
            const midY = rect.height / 2;
            const rotateAmt = 10;
            rotateX.set(-((y - midY) / midY) * rotateAmt);
            rotateY.set(((x - midX) / midX) * rotateAmt);
          };

          const handleMouseLeave = () => {
            rotateX.set(0);
            rotateY.set(0);
            scale.set(1);
          };

          const handleMouseEnter = () => {
            scale.set(1.06);
          };

          return (
            <motion.a
              key={index}
              href={tool.link}
              ref={ref}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onMouseEnter={handleMouseEnter}
              style={{
                rotateX,
                rotateY,
                scale,
                transformStyle: "preserve-3d",
              }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="relative block bg-white rounded-2xl p-8 border border-[#0F3C4C]/10 
                         shadow-md cursor-pointer transform-gpu perspective-[1000px] 
                         hover:shadow-[0_15px_40px_rgba(0,179,134,0.18)] 
                         hover:border-[#00B386]/40 text-center w-[280px] h-[230px]
                         hover:translate-y-[-6px] transition-all duration-300 ease-out"
            >
              {/* 柔光扫过效果 */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-transparent via-white/40 to-transparent opacity-0 rounded-2xl"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />

              <div
                className={`w-14 h-14 ${tool.color} rounded-xl flex items-center justify-center mb-4 mx-auto shadow-sm`}
              >
                <Icon className={`${tool.iconColor}`} size={28} />
              </div>

              <h3 className="text-lg font-semibold text-[#0F3C4C] mb-2">
                {tool.title}
              </h3>

              <p className="text-[#0F3C4C]/70 text-sm leading-relaxed mb-4 px-2">
                {tool.description}
              </p>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
};
