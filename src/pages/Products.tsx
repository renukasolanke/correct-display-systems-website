import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Filter, Search } from 'lucide-react';
import {
  CATEGORIES,
  IMAGE_SOURCE_NOTICE,
  PRODUCTS,
  PRODUCTS_BY_CATEGORY,
} from '../data/products';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ButtonLink } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { SectionTitle } from '../components/SectionTitle';

export const Products: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    document.title = 'All 61 Products & Categories | Correct Display Systems';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Browse all 61 supplied writing boards, boards with stands, notice and display boards, sliding aluminium channel boards, glass and acrylic boards, office planners, and accessories.'
      );
    }
  }, []);

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return PRODUCTS_BY_CATEGORY.filter(
      (group) => selectedCategory === 'All' || group.name === selectedCategory
    )
      .map((group) => ({
        ...group,
        products: group.products.filter((product) => {
          if (!q) return true;
          return (
            product.name.toLowerCase().includes(q) ||
            product.code.toLowerCase().includes(q) ||
            product.category.toLowerCase().includes(q) ||
            product.description.toLowerCase().includes(q) ||
            product.variantsLabel.toLowerCase().includes(q) ||
            product.usage.some((u) => u.toLowerCase().includes(q)) ||
            product.searchPhrases.some((s) => s.toLowerCase().includes(q))
          );
        }),
      }))
      .filter((group) => group.products.length > 0);
  }, [selectedCategory, searchQuery]);

  const totalMatching = useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.products.length, 0),
    [filteredGroups]
  );

  return (
    <div>
      {/* Products Page Header */}
      <section className="bg-white border-b border-[#E2E2E2] py-10 lg:py-12">
        <div className="container">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
            className="mb-4"
          />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <SectionTitle
                eyebrow="Complete Catalogue (#01 – #61)"
                title="All 61 Active Products Across 7 Categories"
                subtitle="Filter by category, search by product name or keyword, or open dedicated category and product specification pages."
                as="h1"
              />
            </div>
            <div className="shrink-0">
              <ButtonLink to="/contact" variant="primary" size="md">
                Request Custom / Bulk Quote
                <ArrowRight size={16} />
              </ButtonLink>
            </div>
          </div>

          {/* Direct Category Page Pills */}
          <div className="flex flex-wrap gap-2 mt-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/products/category/${cat.id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-[#E2E2E2] rounded-sm bg-[#F8F9FA] text-[#111111] hover:border-[#87CEEB] hover:bg-[#F2FAFD] transition-colors"
              >
                <span>{cat.number}.</span>
                <span>{cat.name}</span>
                <span className="text-[#666666]">({cat.count})</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Search, Filter & Category-wise Product Sections */}
      <section className="section section-white">
        <div className="container">
          <div className="catalogue-toolbar">
            <div className="search-box">
              <Search size={18} />
              <input
                type="search"
                className="search-input"
                placeholder="Search by product name, #code, or keyword (e.g. magnetic, glass, #06, school)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search products"
              />
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              <Filter size={17} className="text-[#111111]" />
              <select
                className="filter-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Filter by product category"
              >
                <option value="All">All Categories ({PRODUCTS.length})</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.number}. {cat.name} ({cat.count})
                  </option>
                ))}
              </select>
            </div>

            <span className="results-count">
              Showing {totalMatching} of {PRODUCTS.length} products
            </span>
          </div>

          {filteredGroups.length === 0 ? (
            <div className="notice-box">
              No matching active products found for &ldquo;{searchQuery}&rdquo;.{' '}
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="font-bold underline decoration-[#111111] cursor-pointer bg-transparent border-0 p-0 text-[#111111]"
              >
                Reset filters
              </button>
              .
            </div>
          ) : (
            <div className="space-y-12">
              {filteredGroups.map((group) => (
                <div key={group.id}>
                  <div className="flex flex-wrap items-end justify-between gap-4 pb-3 mb-5 border-b border-[#E2E2E2]">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#555555]">
                        Category {group.number} · {group.products.length} Products
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#111111] m-0 mt-1">
                        {group.name}
                      </h2>
                      <p className="text-sm text-[#555555] m-0 mt-0.5">{group.subtitle}</p>
                    </div>
                    <Link
                      to={`/products/category/${group.id}`}
                      className="text-sm font-semibold text-[#111111] hover:underline decoration-[#87CEEB] underline-offset-4"
                    >
                      Open {group.name} page →
                    </Link>
                  </div>

                  <div className="products-grid">
                    {group.products.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <p className="mt-10 mb-0 text-xs text-[#666666]">{IMAGE_SOURCE_NOTICE}</p>
        </div>
      </section>
    </div>
  );
};
