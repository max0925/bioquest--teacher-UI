import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PillTabs from "./PillTabs";
import { BioQuestChat } from "./BioQuestChat";
import { ChatView } from "./ChatView";

export const CoreToolsSection = () => {
  const tabs = [
    { id: "curriculum", label: "AI Curriculum Design" },
    { id: "arvr", label: "AR/VR Creator" },
    { id: "quiz", label: "Quiz & Insights" },
  ];

  const [active, setActive] = useState<string>("arvr");
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = (msg: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        role: "user",
        content: msg,
        timestamp: new Date(),
      },
    ]);

    setIsLoading(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "Got it! Here's a sample AR/VR concept generated based on your description (you can also drop photos or lesson PDFs here).",
          timestamp: new Date(),
        },
      ]);
      setIsLoading(false);
    }, 1200);
  };

  const Content = () => {
    switch (active) {
      // === 1️⃣ Curriculum Design ===
      case "curriculum":
        return (
          <div className="text-center text-[#0F3C4C]/80">
            <h3 className="text-2xl font-semibold mb-3">
              AI Curriculum Design
            </h3>
            <p className="mb-6">
              Generate structured lesson plans and multimedia content based on
              your ideas.
            </p>
            <div className="border border-[#0F3C4C]/10 rounded-2xl bg-white/90 shadow-sm">
              <BioQuestChat />
            </div>
          </div>
        );

      // === 2️⃣ AR/VR Creator ===
      case "arvr":
        return (
          <div className="text-center text-[#0F3C4C]/80">
            <h3 className="text-2xl font-semibold mb-3">AR/VR Creator</h3>
            <p className="mb-6 text-[#0F3C4C]/70">
              Turn your lesson ideas into immersive experiences.
              <br />
              💡 You can also drop photos, 3D models, or lesson materials here —
              the AI will interpret them to help design your virtual classroom.
            </p>

            {/* Chat Section */}
            <div
              className="border border-[#0F3C4C]/10 rounded-2xl overflow-hidden shadow-md"
              onDrop={(e) => {
                e.preventDefault();
                const fileList = e.dataTransfer.files;
                if (fileList.length > 0) {
                  const fileNames = Array.from(fileList)
                    .map((f) => f.name)
                    .join(", ");
                  setMessages((prev) => [
                    ...prev,
                    {
                      id: Date.now(),
                      role: "user",
                      content: `📎 Uploaded: ${fileNames}`,
                      timestamp: new Date(),
                    },
                  ]);
                }
              }}
              onDragOver={(e) => e.preventDefault()}
            >
              <ChatView
                messages={messages}
                isLoading={isLoading}
                onSendMessage={handleSendMessage}
              />
            </div>
          </div>
        );

      // === 3️⃣ Quiz & Insights ===
      case "quiz":
        return (
          <div className="text-center text-[#0F3C4C]/80">
            <h3 className="text-2xl font-semibold mb-3">Quiz & Insights</h3>
            <p className="mb-6 text-[#0F3C4C]/70">
              Generate quizzes, reflections, and learning analytics from any
              topic or resource.
            </p>
            <div className="border border-[#0F3C4C]/10 rounded-2xl overflow-hidden shadow-md">
              <ChatView
                messages={messages}
                isLoading={isLoading}
                onSendMessage={handleSendMessage}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="mt-10 md:mt-14 mb-20">
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* ✅ Tabs */}
        <PillTabs
          items={tabs}
          activeId={active}
          onChange={setActive}
          className="mx-auto"
        />

        {/* ✅ 动态内容 */}
        <div className="relative mt-10 min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <Content />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
