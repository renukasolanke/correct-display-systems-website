import React from 'react';
import { CategoryMeta } from '../data/products';

interface CategoryCardProps {
  category: CategoryMeta;
  active?: boolean;
  onSelect: (categoryName: string) => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  active = false,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(category.name)}
      aria-pressed={active}
      className={`text-left border rounded-md p-4 transition-all cursor-pointer flex flex-col ${
        active
          ? 'border-[#111111] bg-[#E5F5FC] shadow-sm'
          : 'border-[#E2E2E2] bg-white hover:border-[#87CEEB] hover:bg-[#F2FAFD]'
      }`}
    >
      <div className="w-full aspect-[4/3] bg-white border border-[#E2E2E2] rounded-sm p-3 mb-3 flex items-center justify-center">
        <img
          src={category.image}
          alt={`${category.name} reference visual`}
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </div>
      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#555555] mb-1">
        <span>Group {category.number}</span>
        <span>{category.count} Products</span>
      </div>
      <h3 className="text-base font-bold text-[#111111] mb-1">{category.name}</h3>
      <p className="text-xs text-[#555555] m-0">{category.subtitle}</p>
    </button>
  );
};
