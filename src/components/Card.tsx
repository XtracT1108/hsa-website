import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  border?: 'default' | 'amber' | 'indigo' | 'none';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = true,
  border = 'default',
  padding = 'md',
  onClick,
}) => {
  const borderStyles = {
    default: 'border border-[#0F172A]/10 bg-white shadow-[0_2px_0_rgba(24,22,46,0.06)]',
    amber: 'border border-[#FBBF24]/50 bg-[#FFFBEB] shadow-[0_2px_0_rgba(245,158,11,0.12)]',
    indigo: 'border border-[#2563EB]/20 bg-[#EEF1FF]/60 shadow-[0_2px_0_rgba(34,68,255,0.08)]',
    none: 'border-0 bg-transparent',
  };

  const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6 sm:p-7',
    lg: 'p-8 sm:p-10',
  };

  const hoverStyle = hover
    ? 'transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_28px_-12px_rgba(24,22,46,0.16)] hover:border-[#0F172A]/25'
    : '';

  return (
    <div
      onClick={onClick}
      className={`rounded-3xl ${borderStyles[border]} ${paddingStyles[padding]} ${hoverStyle} ${className}`}
    >
      {children}
    </div>
  );
};
