import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Filter, Search } from 'lucide-react';
import {
  CATEGORIES,
  IMAGE_SOURCE_NOTICE,
  PRODUCTS,
  ProductCategory,
  SIZING_POLICY,
} from '../data/products';
import { Button, ButtonLink } from '../components/Button';
import { CategoryCard } from '../components/CategoryCard';
import { ProductCard } from '../components/ProductCard';
import { SectionTitle } from '../components/SectionTitle';

const WHY_CHOOSE_US = [
  {
    code: '01',
    title: 'Custom Product Options',
    description:
      'Custom Size - As Per Order is available on eligible writing boards, notice boards, sliding channel assemblies, glass/acrylic panels, and mild-steel stands, subject to manufacturing confirmation.',
  },
  {
    code: '02',
    title: 'Multiple Writing & Display Solutions',
    description:
      'A structured catalogue of 61 supplied products covering green and black chalkboards, magnetic and non-magnetic whiteboards, pin-up notice cabinets, glass boards, and planners.',
  },
  {
    code: '03',
    title: 'Institutional & Office Applications',
    description:
      'Standard board formats through 4 x 8 ft and 4 x 10 ft Special Order options built for classrooms, coaching institutes, offices, factories, hospitals, and training rooms.',
  },
  {
    code: '04',
    title: 'Enquiry-Based Specification Review',
    description:
      'Every quotation is reviewed directly against your required dimensions, quantity, surface variant, stand or wall mounting, and installation requirements before order confirmation.',
  },
];

export const Home: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as ProductCategory | 'All') || 'All';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam && CATEGORIES.some((c) => c.name === catParam)) {
      setSelectedCategory(catParam);
    } else if (!catParam) {
      setSelectedCategory('All');
    }
  }, [searchParams]);

  const handleCategoryChange = (categoryName: string) => {
    setSelectedCategory(categoryName);
    if (categoryName === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: categoryName }, { replace: true });
    }
  };

  const scrollToCatalogue = () => {
    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;

      if (!matchesCategory) return false;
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
    });
  }, [selectedCategory, searchQuery]);

  return (
    <>
      {/* 1. Professional Hero Section */}
      <section className="bg-white border-b border-[#E2E2E2] py-12 lg:py-16">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className="section-eyebrow">Correct Display Systems</span>
            <h1 className="mt-2 mb-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#111111] leading-[1.15]">
              Writing, Notice &amp; Display Board Manufacturing for Institutional &amp; Office Spaces
            </h1>
            <p className="mb-6 text-base sm:text-lg text-[#444444] leading-relaxed max-w-xl">
              Correct Display Systems supplies a structured range of 61 writing boards,
              stand-mounted assemblies, notice cabinets, aluminium sliding channel systems,
              glass and acrylic boards, office planners, and display accessories.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <Button variant="primary" size="lg" onClick={scrollToCatalogue}>
                Explore Products
                <ArrowRight size={17} />
              </Button>
              <ButtonLink to="/get-in-touch" variant="secondary" size="lg">
                Get In Touch
              </ButtonLink>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#E2E2E2]">
              <div>
                <div className="text-xl font-bold text-[#111111]">61 Products</div>
                <div className="text-xs uppercase tracking-wider text-[#666666] mt-0.5">
                  Across 7 Categories
                </div>
              </div>
              <div>
                <div className="text-xl font-bold text-[#111111]">Up to 4 x 8 ft</div>
                <div className="text-xs uppercase tracking-wider text-[#666666] mt-0.5">
                  Standard Board Sizes
                </div>
              </div>
              <div>
                <div className="text-xl font-bold text-[#111111]">4 x 10 ft &amp; Custom</div>
                <div className="text-xs uppercase tracking-wider text-[#666666] mt-0.5">
                  Special &amp; Per-Order Builds
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-[#E2E2E2] border-t-4 border-t-[#87CEEB] rounded-md bg-white shadow-sm overflow-hidden">
              <div className="bg-[#F8F9FA] p-6 sm:p-8 flex items-center justify-center border-b border-[#E2E2E2]">
                <img
                  src="/images/products/02-white-marker-board.png"
                  alt="Correct Display Systems #02 White Marker Board — AI-generated reference mockup"
                  className="w-full max-w-[360px] h-56 sm:h-64 object-contain"
                />
              </div>
              <div className="grid grid-cols-3 divide-x divide-[#E2E2E2] bg-white">
                <Link
                  to="/products/green-chalk-board"
                  className="p-3 flex flex-col items-center gap-2 hover:bg-[#F2FAFD] transition-colors"
                >
                  <img
                    src="/images/products/01-green-chalk-board.png"
                    alt="#01 Green Chalk Board"
                    className="h-14 w-auto object-contain"
                  />
                  <span className="text-xs font-semibold text-[#111111] text-center">
                    #01 Green Chalk Board
                  </span>
                </Link>
                <Link
                  to="/products/horizontal-sliding-writing-board"
                  className="p-3 flex flex-col items-center gap-2 hover:bg-[#F2FAFD] transition-colors"
                >
                  <img
                    src="/images/products/33-horizontal-sliding-writing-board.png"
                    alt="#33 Horizontal Sliding Writing Board"
                    className="h-14 w-auto object-contain"
                  />
                  <span className="text-xs font-semibold text-[#111111] text-center">
                    #33 Sliding Board
                  </span>
                </Link>
                <Link
                  to="/products/acrylic-door-notice-board"
                  className="p-3 flex flex-col items-center gap-2 hover:bg-[#F2FAFD] transition-colors"
                >
                  <img
                    src="/images/products/25-acrylic-door-notice-board.png"
                    alt="#25 Acrylic Door Notice Board"
                    className="h-14 w-auto object-contain"
                  />
                  <span className="text-xs font-semibold text-[#111111] text-center">
                    #25 Notice Cabinet
                  </span>
                </Link>
              </div>
            </div>
            <p className="mt-2.5 text-xs text-[#666666]">{IMAGE_SOURCE_NOTICE}</p>
          </div>
        </div>
      </section>

      {/* 2. Company Introduction */}
      <section className="py-12 bg-[#F8F9FA] border-b border-[#E2E2E2]">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <SectionTitle
              eyebrow="Company Introduction"
              title="Dedicated Writing &amp; Display Board Supply Across 7 Product Groups"
            />
            <p className="text-sm sm:text-base text-[#444444] leading-relaxed m-0 max-w-3xl">
              Correct Display Systems organizes its supplied range into 61 exact catalogue products
              for schools, colleges, offices, training centres, hospitals, factories, and board
              fabricators. Each listing separates standard formats, 4 x 10 ft Special Order
              requirements, and custom-size eligibility so buyers receive accurate specifications
              before manufacturing confirmation.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <ButtonLink to="/about-us" variant="secondary" size="md">
              About Correct Display Systems
              <ArrowRight size={15} />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 3. Product Category Showcase */}
      <section className="section bg-white border-b border-[#E2E2E2]">
        <div className="container">
          <SectionTitle
            eyebrow="Product Categories"
            title="Seven Core Product Groups"
            subtitle="Select any category card below to filter the 61-product catalogue."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                active={selectedCategory === category.name}
                onSelect={(name) => {
                  handleCategoryChange(name);
                  scrollToCatalogue();
                }}
              />
            ))}

            <button
              type="button"
              onClick={() => {
                handleCategoryChange('All');
                scrollToCatalogue();
              }}
              className={`text-left border rounded-md p-4 transition-all cursor-pointer flex flex-col justify-between ${
                selectedCategory === 'All'
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-[#E2E2E2] bg-white hover:border-[#87CEEB] hover:bg-[#F2FAFD]'
              }`}
            >
              <div>
                <span
                  className={`inline-block text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-sm mb-3 ${
                    selectedCategory === 'All'
                      ? 'bg-[#87CEEB] text-[#111111]'
                      : 'bg-[#E5F5FC] text-[#111111]'
                  }`}
                >
                  Complete Range
                </span>
                <h3
                  className={`text-lg font-bold mb-2 ${
                    selectedCategory === 'All' ? 'text-white' : 'text-[#111111]'
                  }`}
                >
                  All 61 Products
                </h3>
                <p
                  className={`text-sm ${
                    selectedCategory === 'All' ? 'text-[#E0E0E0]' : 'text-[#555555]'
                  }`}
                >
                  View every supplied writing board, stand assembly, notice cabinet, sliding track,
                  planner, and accessory.
                </p>
              </div>
              <span
                className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${
                  selectedCategory === 'All' ? 'text-[#87CEEB]' : 'text-[#111111]'
                }`}
              >
                Show All Categories
                <ArrowRight size={15} />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Complete Product Catalogue & 5. Search / Category Filters */}
      <section id="catalogue" className="section section-white">
        <div className="container">
          <SectionTitle
            eyebrow="Complete Catalogue (#01 – #61)"
            title={selectedCategory === 'All' ? 'All 61 Active Products' : selectedCategory}
            subtitle="Search by product name, #code, usage, or keyword, or filter by category. Click any card to view full specifications."
          />

          <div className="catalogue-toolbar">
            <div className="search-box">
              <Search size={18} />
              <input
                type="search"
                className="search-input"
                placeholder="Search by name, #code, or keyword (e.g. magnetic, glass, #06, school)..."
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
                onChange={(e) => handleCategoryChange(e.target.value)}
                aria-label="Filter by product category"
              >
                <option value="All">All Categories (61)</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.number}. {cat.name} ({cat.count})
                  </option>
                ))}
              </select>
            </div>

            <span className="results-count">
              Showing {filteredProducts.length} of {PRODUCTS.length} products
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="notice-box">
              No matching supplied products found for &ldquo;{searchQuery}&rdquo;.{' '}
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange('All');
                }}
                className="font-bold underline decoration-[#111111] cursor-pointer bg-transparent border-0 p-0 text-[#111111]"
              >
                Reset filters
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
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="section bg-white border-b border-[#E2E2E2]">
        <div className="container">
          <SectionTitle
            eyebrow="Why Choose Correct Display Systems"
            title="Verified Product Range &amp; Transparent Sizing Policy"
            subtitle="Structured catalogue selections confirmed by our manufacturing team prior to order finalization."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.code}
                className="border border-[#E2E2E2] rounded-md p-5 bg-[#F8F9FA] flex flex-col gap-2"
              >
                <span className="inline-block w-fit text-xs font-bold px-2 py-0.5 rounded-sm bg-[#87CEEB] text-[#111111]">
                  {item.code}
                </span>
                <h3 className="text-base font-bold text-[#111111] m-0">{item.title}</h3>
                <p className="text-sm text-[#444444] m-0 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="policy-grid mt-6">
            {SIZING_POLICY.map((policy) => (
              <div key={policy.label} className="policy-card">
                <span className="policy-label">{policy.label}</span>
                <p>{policy.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Custom Enquiry CTA */}
      <section className="section bg-white">
        <div className="container">
          <div className="bg-[#111111] text-white border-t-[3px] border-t-[#87CEEB] rounded-md p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#87CEEB] mb-2">
                Custom Enquiry Desk
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white m-0 mb-2">
                Have a custom size or institutional requirement?
              </h2>
              <p className="text-sm sm:text-base text-[#D4D4D4] m-0 leading-relaxed">
                Contact our team with your product selection, required dimensions, quantity, surface
                preference, stand or wall mounting, and delivery location.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <ButtonLink to="/get-in-touch" variant="primary" size="lg">
                Request Custom Enquiry
                <ArrowRight size={17} />
              </ButtonLink>
              <ButtonLink to="/about-us" variant="outline-light" size="lg">
                About Our Company
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
