import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getProductBySlug, IMAGE_SOURCE_NOTICE, PRODUCTS } from '../data/products';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ButtonLink } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { ProductInfoSection } from '../components/ProductInfoSection';
import { SectionTitle } from '../components/SectionTitle';

const SPECIAL_ORDER_VALUE = '4 x 10 ft (Special Order)';
const CUSTOM_ORDER_VALUE = 'Custom Size - As Per Order (Subject to manufacturing confirmation)';

export const ProductDetails: React.FC = () => {
  const { productSlug } = useParams<{ productSlug: string }>();
  const product = productSlug ? getProductBySlug(productSlug) : undefined;

  const [selectedVariant, setSelectedVariant] = useState<string>(
    product?.variants[0] ?? ''
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    product?.standardSizes[0] ?? ''
  );

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] ?? '');
      setSelectedSize(product.standardSizes[0] ?? '');
    }
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id
    ).slice(0, 3);
  }, [product]);

  if (!product) {
    return (
      <section className="section bg-white">
        <div className="container">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Product Not Found' }]}
            className="mb-6"
          />
          <div className="border border-[#E2E2E2] border-t-4 border-t-[#87CEEB] rounded-md p-8 max-w-xl">
            <span className="section-eyebrow">Catalogue Lookup</span>
            <h1 className="text-2xl font-bold text-[#111111] mt-2 mb-3">
              Product Not Found
            </h1>
            <p className="text-[#444444] mb-6">
              No active product matched &ldquo;{productSlug}&rdquo; in Correct Display Systems&apos;
              61-product catalogue.
            </p>
            <ButtonLink
              to="/#catalogue"
              state={{ scrollTo: 'catalogue' }}
              variant="primary"
              size="md"
            >
              <ArrowLeft size={16} />
              Back to Products
            </ButtonLink>
          </div>
        </div>
      </section>
    );
  }

  const enquiryUrl = `/get-in-touch?product=${encodeURIComponent(
    product.name
  )}&code=${encodeURIComponent(product.code)}&variant=${encodeURIComponent(
    selectedVariant
  )}&size=${encodeURIComponent(selectedSize)}`;

  return (
    <>
      {/* Product Header & Breadcrumb Strip */}
      <section className="bg-[#F8F9FA] border-b border-[#E2E2E2] py-5">
        <div className="container flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              {
                label: 'Products',
                to: '/#catalogue',
              },
              {
                label: product.category,
                to: `/?category=${encodeURIComponent(product.category)}#catalogue`,
              },
              { label: `${product.code} ${product.name}` },
            ]}
          />

          <Link
            to={`/?category=${encodeURIComponent(product.category)}#catalogue`}
            state={{ scrollTo: 'catalogue' }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:underline decoration-[#87CEEB] underline-offset-4"
          >
            <ArrowLeft size={15} />
            Back to Products
          </Link>
        </div>
      </section>

      {/* Main Product Details Section */}
      <section className="py-8 sm:py-12 bg-white border-b border-[#E2E2E2]">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Large Product Image Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="border border-[#E2E2E2] border-t-4 border-t-[#87CEEB] rounded-md bg-white overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#E2E2E2] bg-[#F8F9FA]">
                <span className="inline-block bg-[#111111] text-white text-xs font-bold px-2.5 py-1 rounded-sm tracking-wider">
                  {product.code}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#555555]">
                  Group {product.categoryNumber} · {product.category}
                </span>
              </div>

              <div className="p-6 sm:p-8 bg-white flex items-center justify-center aspect-[4/3]">
                <img
                  src={product.image}
                  alt={`${product.code} ${product.name} — AI-generated reference mockup`}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="px-4 py-3 bg-[#F8F9FA] border-t border-[#E2E2E2] text-xs text-[#555555] leading-relaxed">
                {IMAGE_SOURCE_NOTICE}
              </div>
            </div>
          </div>

          {/* Specifications & Enquiry Configuration Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div>
              <span className="section-eyebrow">
                {product.code} · {product.category}
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#111111] mt-1 mb-3">
                {product.name}
              </h1>
              <p className="text-base text-[#444444] leading-relaxed m-0">
                {product.description}
              </p>
            </div>

            {/* Variants */}
            <div className="border border-[#E2E2E2] rounded-md p-4 bg-[#F8F9FA]">
              <span className="option-label">Available Variants ({product.variantsLabel})</span>
              <div className="chip-row">
                {product.variants.map((variant) => (
                  <button
                    key={variant}
                    type="button"
                    className={`chip-btn ${selectedVariant === variant ? 'selected' : ''}`}
                    onClick={() => setSelectedVariant(variant)}
                  >
                    {variant}
                  </button>
                ))}
              </div>
            </div>

            {/* Standard Sizes */}
            <div className="border border-[#E2E2E2] rounded-md p-4 bg-white">
              <span className="option-label">Standard Sizes / Formats</span>
              <div className="chip-row">
                {product.standardSizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`chip-btn ${selectedSize === size ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Special Order 4 x 10 ft (Only where applicable) */}
            {product.hasSpecialOrder4x10 && (
              <div className="border border-[#87CEEB] rounded-md p-4 bg-[#F2FAFD]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="option-label m-0">Special Order Size</span>
                  <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#87CEEB] text-[#111111]">
                    Special Order
                  </span>
                </div>
                <div className="chip-row mb-2.5">
                  <button
                    type="button"
                    className={`chip-btn special ${
                      selectedSize === SPECIAL_ORDER_VALUE ? 'selected' : ''
                    }`}
                    onClick={() => setSelectedSize(SPECIAL_ORDER_VALUE)}
                  >
                    {SPECIAL_ORDER_VALUE}
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-[#333333] m-0 leading-relaxed">
                  {product.specialOrderNote ||
                    '4 x 10 ft (40 sq ft) cannot be supplied as a single 8 x 4 ft sheet. Quotation confirmation is required for joined or multiple-panel construction, seams, logistics, and fitting.'}
                </p>
              </div>
            )}

            {/* Custom-Size Availability (Excluded for consumable accessories) */}
            {product.customOrderAllowed && !product.isConsumableAccessory && (
              <div className="border border-[#E2E2E2] rounded-md p-4 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="option-label m-0">Custom Size Availability</span>
                  <span className="text-xs font-semibold text-[#555555]">
                    Subject to manufacturing confirmation
                  </span>
                </div>
                <div className="chip-row mb-2">
                  <button
                    type="button"
                    className={`chip-btn ${selectedSize === CUSTOM_ORDER_VALUE ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(CUSTOM_ORDER_VALUE)}
                  >
                    {CUSTOM_ORDER_VALUE}
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-[#444444] m-0">{product.customOrderLabel}</p>
              </div>
            )}

            {/* Prominent Get Enquiry CTA + Back Link */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <ButtonLink to={enquiryUrl} variant="primary" size="lg" className="flex-1">
                Get Enquiry for {product.code} {product.name}
                <ArrowRight size={17} />
              </ButtonLink>
              <ButtonLink
                to="/#catalogue"
                state={{ scrollTo: 'catalogue' }}
                variant="secondary"
                size="lg"
              >
                <ArrowLeft size={16} />
                Back to Products
              </ButtonLink>
            </div>

            {/* Reusable Product Information Section */}
            <ProductInfoSection product={product} />

            <div className="notice-box text-xs sm:text-sm">
              <strong>Manufacturing Verification Notice:</strong> Listed sizes and variants are
              suggested catalogue selections only — not confirmation of factory capacity,
              inventory, materials, warranty, or quoted price. All orders are confirmed upon
              manufacturing review.
            </div>
          </div>
        </div>
      </section>

      {/* Related Products from Same Category */}
      {relatedProducts.length > 0 && (
        <section className="section section-white">
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <SectionTitle
                eyebrow={`Group ${product.categoryNumber}`}
                title={`Related Products in ${product.category}`}
              />
              <Link
                to={`/?category=${encodeURIComponent(product.category)}#catalogue`}
                state={{ scrollTo: 'catalogue' }}
                className="text-sm font-semibold text-[#111111] hover:underline decoration-[#87CEEB] underline-offset-4 mb-4"
              >
                View all in {product.category} →
              </Link>
            </div>

            <div className="products-grid">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
