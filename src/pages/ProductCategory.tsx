import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import {
  CATEGORIES,
  IMAGE_SOURCE_NOTICE,
  PRODUCTS_BY_CATEGORY,
} from '../data/products';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ButtonLink } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { NotFound } from './NotFound';

export const ProductCategory: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const [searchQuery, setSearchQuery] = useState('');

  const categoryGroup = useMemo(
    () => PRODUCTS_BY_CATEGORY.find((cat) => cat.id === categorySlug),
    [categorySlug]
  );

  useEffect(() => {
    setSearchQuery('');
    if (categoryGroup) {
      document.title = `${categoryGroup.name} | Correct Display Systems`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          `${categoryGroup.name} (${categoryGroup.count} products): ${categoryGroup.subtitle}. Explore sizes, variants, and enquiry options.`
        );
      }
    }
  }, [categoryGroup]);

  const filteredProducts = useMemo(() => {
    if (!categoryGroup) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return categoryGroup.products;

    return categoryGroup.products.filter(
      (product) =>
        product.name.toLowerCase().includes(q) ||
        product.code.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.variantsLabel.toLowerCase().includes(q) ||
        product.usage.some((u) => u.toLowerCase().includes(q)) ||
        product.searchPhrases.some((s) => s.toLowerCase().includes(q))
    );
  }, [categoryGroup, searchQuery]);

  if (!categoryGroup) {
    return <NotFound />;
  }

  return (
    <div>
      {/* Category Hero */}
      <section className="bg-[#F2FAFD] border-b border-[#87CEEB] py-10 lg:py-12">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Products', to: '/products' },
              { label: categoryGroup.name },
            ]}
            className="mb-4"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <span className="section-eyebrow">
                Category {categoryGroup.number} · {categoryGroup.count} Active Products
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#111111] mt-2 mb-2 leading-[1.15]">
                {categoryGroup.name}
              </h1>
              <p className="text-base text-[#444444] m-0 max-w-2xl">
                {categoryGroup.subtitle}. Select any product below for full dimensions, variants,
                and enquiry submission.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <ButtonLink to="/products" variant="secondary" size="md">
                <ArrowLeft size={15} />
                All 61 Products
              </ButtonLink>
              <ButtonLink to="/contact" variant="primary" size="md">
                Get In Touch
                <ArrowRight size={15} />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Category Switcher + Product Grid */}
      <section className="section bg-white">
        <div className="container">
          <div className="flex flex-wrap gap-2 mb-6" aria-label="Switch category">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/products/category/${cat.id}`}
                className={`chip-btn ${cat.id === categoryGroup.id ? 'selected' : ''}`}
              >
                {cat.number}. {cat.name} ({cat.count})
              </Link>
            ))}
          </div>

          <div className="catalogue-toolbar">
            <div className="search-box">
              <Search size={18} />
              <input
                type="search"
                className="search-input"
                placeholder={`Search within ${categoryGroup.name}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={`Search within ${categoryGroup.name}`}
              />
            </div>

            <span className="results-count">
              Showing {filteredProducts.length} of {categoryGroup.products.length} products in{' '}
              {categoryGroup.name}
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="notice-box">
              No matching products in {categoryGroup.name} for &ldquo;{searchQuery}&rdquo;.{' '}
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="font-bold underline decoration-[#111111] cursor-pointer bg-transparent border-0 p-0 text-[#111111]"
              >
                Clear search
              </button>
              .
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <p className="mt-10 mb-0 text-xs text-[#666666]">{IMAGE_SOURCE_NOTICE}</p>
        </div>
      </section>
    </div>
  );
};
