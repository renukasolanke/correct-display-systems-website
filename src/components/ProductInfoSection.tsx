import React from 'react';
import { Product } from '../data/products';

interface ProductInfoSectionProps {
  product: Product;
}

export const ProductInfoSection: React.FC<ProductInfoSectionProps> = ({ product }) => {
  return (
    <div className="border border-[#E2E2E2] rounded-md overflow-hidden">
      <div className="px-4 py-2.5 bg-[#111111] text-white text-xs font-bold uppercase tracking-wider">
        Verified Catalogue Specifications &amp; Product Information
      </div>
      <dl className="m-0 divide-y divide-[#E2E2E2] text-sm">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3 bg-white">
          <dt className="font-semibold text-[#111111]">Product Number &amp; Name</dt>
          <dd className="sm:col-span-2 m-0 text-[#444444]">
            {product.code} {product.name}
          </dd>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3 bg-[#F8F9FA]">
          <dt className="font-semibold text-[#111111]">Category</dt>
          <dd className="sm:col-span-2 m-0 text-[#444444]">
            {product.categoryNumber}. {product.category}
          </dd>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3 bg-white">
          <dt className="font-semibold text-[#111111]">Available Variants</dt>
          <dd className="sm:col-span-2 m-0 text-[#444444]">{product.variantsLabel}</dd>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3 bg-[#F8F9FA]">
          <dt className="font-semibold text-[#111111]">Standard Sizes</dt>
          <dd className="sm:col-span-2 m-0 text-[#444444]">
            {product.standardSizes.join(', ')}
          </dd>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3 bg-white">
          <dt className="font-semibold text-[#111111]">Special Order (4 x 10 ft)</dt>
          <dd className="sm:col-span-2 m-0 text-[#444444]">
            {product.hasSpecialOrder4x10
              ? product.specialOrderNote || 'Available as Special Order on quotation confirmation'
              : 'Not listed for this product'}
          </dd>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3 bg-[#F8F9FA]">
          <dt className="font-semibold text-[#111111]">Custom Size Option</dt>
          <dd className="sm:col-span-2 m-0 text-[#444444]">
            {product.customOrderAllowed && !product.isConsumableAccessory
              ? product.customOrderLabel
              : 'Not applicable (supplied per stocked SKU)'}
          </dd>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3 bg-white">
          <dt className="font-semibold text-[#111111]">Applications &amp; Usage</dt>
          <dd className="sm:col-span-2 m-0 text-[#444444]">
            <div className="flex flex-wrap gap-1.5">
              {product.usage.map((useCase) => (
                <span
                  key={useCase}
                  className="inline-block px-2.5 py-0.5 text-xs font-semibold bg-[#E5F5FC] border border-[#B9E2F5] text-[#111111] rounded-sm"
                >
                  {useCase}
                </span>
              ))}
            </div>
          </dd>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3 bg-[#F8F9FA]">
          <dt className="font-semibold text-[#111111]">Catalogue Search Keywords</dt>
          <dd className="sm:col-span-2 m-0 text-[#555555]">
            {product.searchPhrases.join(', ')}
          </dd>
        </div>
      </dl>
    </div>
  );
};
