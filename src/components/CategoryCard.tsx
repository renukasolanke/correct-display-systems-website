import React from 'react';
import { CategoryMeta } from '../data/products';
import { ProductZoomImage } from './AnimatedImage';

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
      className={`category-card text-left border rounded-md p-4 cursor-pointer flex flex-col ${
        active
          ? 'border-[#111111] bg-[#E5F5FC] shadow-sm'
          : 'border-[#E2E2E2] bg-white hover:border-[#87CEEB] hover:bg-[#F2FAFD]'
      }`}
    >
      <div className="w-full aspect-[4/3] bg-white border border-[#E2E2E2] rounded-sm p-3 mb-3 flex items-center justify-center">
        <ProductZoomImage
          src={category.image}
          alt={`${category.name} product group — catalogue reference mockup`}
          loading="lazy"
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 280px"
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
