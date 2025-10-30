import React from 'react';
import { TargetIcon, LayersIcon, RocketIcon } from 'lucide-react';
interface FloatingCardProps {
  title: string;
  content: string;
  color: 'mint' | 'teal' | 'blue';
}
export const FloatingCard = ({
  title,
  content,
  color
}: FloatingCardProps) => {
  const colorStyles = {
    mint: {
      bg: 'bg-[#00B386]/5',
      border: 'border-[#00B386]/30',
      icon: 'text-[#00B386]',
      iconBg: 'bg-[#00B386]/10'
    },
    teal: {
      bg: 'bg-[#0F3C4C]/5',
      border: 'border-[#0F3C4C]/30',
      icon: 'text-[#0F3C4C]',
      iconBg: 'bg-[#0F3C4C]/10'
    },
    blue: {
      bg: 'bg-blue-500/5',
      border: 'border-blue-500/30',
      icon: 'text-blue-600',
      iconBg: 'bg-blue-500/10'
    }
  };
  const icons = {
    mint: TargetIcon,
    teal: LayersIcon,
    blue: RocketIcon
  };
  const Icon = icons[color];
  const styles = colorStyles[color];
  return <div className={`${styles.bg} ${styles.border} border rounded-xl p-4 hover:shadow-md transition-shadow`}>
      <div className="flex items-start gap-3">
        <div className={`${styles.iconBg} rounded-lg p-2 flex-shrink-0`}>
          <Icon className={styles.icon} size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-[#0F3C4C] mb-1">{title}</h3>
          <p className="text-sm text-[#0F3C4C]/70 leading-relaxed">{content}</p>
        </div>
      </div>
    </div>;
};