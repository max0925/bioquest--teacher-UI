import { motion } from "framer-motion";
import React from "react";

type Tab = { id: string; label: string };

interface PillTabsProps {
  items: Tab[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
}

const PillTabs = ({ items, activeId, onChange, className = "" }: PillTabsProps) => {
  return (
    <div className={`inline-flex items-center rounded-full bg-black px-2 py-2 ${className}`}>
      {items.map((t) => {
        const active = t.id === activeId;
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={`relative mx-1 rounded-full px-6 py-2 text-sm font-semibold transition-all
              ${active ? "text-black" : "text-white"}
              focus:outline-none`}
          >
            {active && (
              <motion.span
                layoutId="pill"
                className="absolute inset-0 rounded-full bg-white"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default PillTabs;
