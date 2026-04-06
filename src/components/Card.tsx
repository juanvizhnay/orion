import React from 'react';

interface CardProps {
  title: string;
  value: string | number;
  children?: React.ReactNode;
  description?: string;
}

export const Card = ({ title, value, children, description }: CardProps) => {
  return (
    <div className="bg-space-800/50 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">{title}</p>
          <h3 className="text-3xl font-bold text-white mt-2">{value}</h3>
        </div>
        {children && <div className="text-blue-400 p-3 bg-blue-400/10 rounded-lg">{children}</div>}
      </div>
      {description && <p className="mt-4 text-sm text-gray-400">{description}</p>}
    </div>
  );
};
