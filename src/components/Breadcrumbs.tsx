import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  dark?: boolean;
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  dark = false,
  className = '',
}) => {
  return (
    <nav
      className={`flex items-center flex-wrap gap-1.5 text-sm ${
        dark ? 'text-[#D4D4D4]' : 'text-[#666666]'
      } ${className}`.trim()}
      aria-label="Breadcrumb"
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && <ChevronRight size={14} aria-hidden="true" className="shrink-0" />}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className={`hover:underline decoration-[#87CEEB] underline-offset-4 ${
                  dark ? 'text-[#E5E5E5] hover:text-[#87CEEB]' : 'text-[#555555] hover:text-[#111111]'
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span className={`font-semibold ${dark ? 'text-white' : 'text-[#111111]'}`}>
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
