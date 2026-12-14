import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  CATEGORIES,
  EXCLUDED_PRODUCTS,
  IMAGE_SOURCE_NOTICE,
  SIZING_POLICY,
} from '../data/products';
import { ProductZoomImage } from '../components/AnimatedImage';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ButtonLink } from '../components/Button';
import { SectionTitle } from '../components/SectionTitle';

const COMPANY_VALUES = [
  {
    code: '01',
    title: 'Specification Accuracy',
    description:
      'Every product is listed with exact catalogue naming, surface variants, standard dimensions, and custom-size eligibility without unverified claims.',
  },
  {
    code: '02',
    title: 'Scope Transparency',
    description:
      'Active supplied products are kept clearly separate from excluded items, and consumable accessories are never mislabelled with custom-size options.',
  },
  {
    code: '03',
    title: 'Application-Matched Supply',
    description:
      'Board assemblies, sliding channels, stands, and notice cabinets are matched directly to classrooms, corporate interiors, industrial units, and lobbies.',
  },
];

const PRODUCT_FOCUS_ITEMS = [
  {
    title: 'Standard Board Formats (Up to 4 x 8 ft)',
    detail:
      'Common standard board sizes across applicable writing and display lines include 1.5 x 2, 2 x 3, 2 x 4, 3 x 4, 4 x 4, 4 x 5, 4 x 6, and 4 x 8 ft.',
  },
  {
    title: '4 x 10 ft Special Order Review',
    detail:
      'For applicable board types, 4 x 10 ft (40 sq ft) formats cannot be supplied as a single 8 x 4 ft sheet and are quoted after confirming joined/multiple-panel construction, seams, logistics, and fitting.',
  },
  {
    title: 'Custom Sizing As Per Order',
    detail:
      'Eligible writing boards, notice cabinets, sliding channel boards, glass/acrylic panels, and MS stands can be quoted to custom dimensions subject to manufacturing confirmation.',
  },
  {
    title: 'Quality & Customer Commitment',
    detail:
      'All listed sizes and variants are confirmed with our manufacturing team on material, magnetic property, stand strength, and availability before final order confirmation.',
  },
];

export const AboutUs: React.FC = () => {
  useEffect(() => {
    document.title = 'About Us | Correct Display Systems';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Learn about Correct Display Systems, our 7 product categories, sizing policies, company values, and quality verification commitment.'
      );
    }
  }, []);

  return (
    <div>
      {/* Dark Editorial Page Hero */}
      <section className="bg-[#111111] text-white border-b-[3px] border-b-[#87CEEB] py-12 lg:py-16">
        <div className="container">
          <Breadcrumbs
            dark
            items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
            className="mb-6"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#87CEEB] mb-3">
                Company Introduction
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-white m-0 mb-4 leading-[1.15]">
                About Correct Display Systems
              </h1>
              <p className="text-base sm:text-lg text-[#D4D4D4] m-0 leading-relaxed max-w-3xl">
                Correct Display Systems supplies a structured 61-product catalogue of writing
                boards, stand-mounted assemblies, notice cases, sliding aluminium channel systems,
                glass and acrylic panels, office planners, and display accessories across 7
                categories.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <ButtonLink to="/products" variant="primary" size="md">
                Explore Products
                <ArrowRight size={16} />
              </ButtonLink>
              <ButtonLink to="/contact" variant="outline-light" size="md">
                Get In Touch
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Business Overview */}
      <section className="section bg-white border-b border-[#E2E2E2]">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="border border-[#E2E2E2] border-t-4 border-t-[#87CEEB] rounded-md bg-white p-4">
              <ProductZoomImage
                src="/images/company/workshop-overview.svg"
                alt="Correct Display Systems 61-product catalogue architecture across 7 categories"
                className="w-full h-auto rounded-sm"
                loading="eager"
                width={800}
                height={500}
                studioShadow={false}
                enableZoom={false}
              />
              <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-[#E2E2E2]">
                <div className="flex flex-col items-center gap-1.5 bg-[#F8F9FA] p-2.5 rounded-sm border border-[#E2E2E2]">
                  <ProductZoomImage
                    src="/images/products/01-green-chalk-board.png"
                    alt="#01 Green Chalk Board — catalogue reference mockup"
                    containerClassName="w-full h-14 flex items-center justify-center"
                    className="h-14 w-auto object-contain"
                    sizes="96px"
                  />
                  <span className="text-[11px] font-semibold text-[#111111] text-center">
                    #01 Writing Boards
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1.5 bg-[#F8F9FA] p-2.5 rounded-sm border border-[#E2E2E2]">
                  <ProductZoomImage
                    src="/images/products/14-magnetic-revolving-white-board.png"
                    alt="#14 Magnetic Revolving White Board — catalogue reference mockup"
                    containerClassName="w-full h-14 flex items-center justify-center"
                    className="h-14 w-auto object-contain"
                    sizes="96px"
                  />
                  <span className="text-[11px] font-semibold text-[#111111] text-center">
                    #14 Revolving Stands
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1.5 bg-[#F8F9FA] p-2.5 rounded-sm border border-[#E2E2E2]">
                  <ProductZoomImage
                    src="/images/products/31-single-aluminium-channel-board.png"
                    alt="#31 Single Aluminium Channel Board — catalogue reference mockup"
                    containerClassName="w-full h-14 flex items-center justify-center"
                    className="h-14 w-auto object-contain"
                    sizes="96px"
                  />
                  <span className="text-[11px] font-semibold text-[#111111] text-center">
                    #31 Channel Systems
                  </span>
                </div>
              </div>
              <p className="mt-3 mb-0 text-xs text-[#666666]">{IMAGE_SOURCE_NOTICE}</p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SectionTitle
              eyebrow="Business Overview"
              title="Clear Product Classification Without Ambiguity"
            />
            <p className="text-sm sm:text-base text-[#444444] leading-relaxed mb-4">
              Correct Display Systems keeps distinct board constructions clearly separated—listing
              wall-mounted writing boards, fixed and mobile MS stands, revolving double-sided
              frames, enclosed acrylic and glass notice cases, horizontal sliding aluminium channel
              systems, glass and acrylic panels, and accessories as individual numbered records
              (`#01`–`#61`).
            </p>
            <p className="text-sm sm:text-base text-[#444444] leading-relaxed mb-6">
              Our products serve classrooms, colleges, coaching institutes, offices, conference
              rooms, hospitals, industrial units, and board fabricators. Every quotation is reviewed
              against actual site dimensions and mounting requirements before production.
            </p>
            <div className="notice-box text-xs sm:text-sm">
              <strong>Verified Information Policy:</strong> We do not publish unverified capacity
              figures, invented prices, or excluded product listings.
            </div>
          </div>
        </div>
      </section>

      {/* Product Range Matrix */}
      <section className="section section-white">
        <div className="container">
          <SectionTitle
            eyebrow="7 Product Categories"
            title="Product &amp; Supply Architecture"
            subtitle="Open any category below to view its full product listing."
          />

          <div className="border border-[#E2E2E2] rounded-md overflow-hidden bg-white mb-8">
            <div className="divide-y divide-[#E2E2E2]">
              {CATEGORIES.map((cat, idx) => (
                <div
                  key={cat.id}
                  className={`grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-4 sm:p-5 ${
                    idx % 2 === 1 ? 'bg-[#F8F9FA]' : 'bg-white'
                  }`}
                >
                  <div className="md:col-span-2 flex items-center gap-3">
                    <span className="inline-block px-2.5 py-1 text-xs font-bold bg-[#111111] text-white rounded-sm">
                      {cat.number}
                    </span>
                    <ProductZoomImage
                      src={cat.image}
                      alt={cat.name}
                      containerClassName="w-14 h-12 border border-[#E2E2E2] rounded-sm bg-white p-1 flex items-center justify-center"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="text-base font-bold text-[#111111] m-0">{cat.name}</h3>
                  </div>
                  <div className="md:col-span-4">
                    <p className="text-sm text-[#444444] m-0">{cat.subtitle}</p>
                  </div>
                  <div className="md:col-span-2 flex md:justify-end items-center gap-3">
                    <Link
                      to={`/products/category/${cat.id}`}
                      className="text-sm font-semibold text-[#111111] hover:underline decoration-[#87CEEB] underline-offset-4"
                    >
                      {cat.count} Products →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E2E2E2] rounded-md p-6">
            <h3 className="text-base font-bold text-[#111111] mt-0 mb-2">
              Excluded Product Scope (13 Non-Supplied Types)
            </h3>
            <p className="text-sm text-[#444444] mt-0 mb-4">
              The following 13 product types from Page 21 of the catalogue governance brief are not
              supplied or advertised:
            </p>
            <div className="excluded-list">
              {EXCLUDED_PRODUCTS.map((item, idx) => (
                <div key={item} className="excluded-item">
                  {String(idx + 1).padStart(2, '0')}. {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product & Manufacturing Focus + Quality & Customer Commitment */}
      <section className="section bg-white border-b border-[#E2E2E2]">
        <div className="container">
          <SectionTitle
            eyebrow="Product Focus &amp; Commitment"
            title="Quality &amp; Customer Verification Standards"
            subtitle="All sizing selections and custom builds follow transparent pre-order confirmation."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            {PRODUCT_FOCUS_ITEMS.map((item) => (
              <div
                key={item.title}
                className="border border-[#E2E2E2] border-l-[3px] border-l-[#87CEEB] rounded-md p-5 bg-[#F8F9FA]"
              >
                <h3 className="text-base font-bold text-[#111111] mt-0 mb-2">{item.title}</h3>
                <p className="text-sm text-[#444444] m-0 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="policy-grid">
            {SIZING_POLICY.map((policy) => (
              <div key={policy.label} className="policy-card">
                <span className="policy-label">{policy.label}</span>
                <p>{policy.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="section section-white">
        <div className="container">
          <SectionTitle
            eyebrow="Company Values"
            title="Principles Guiding Every Product Listing &amp; Quotation"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {COMPANY_VALUES.map((val) => (
              <div
                key={val.code}
                className="bg-white border border-[#E2E2E2] border-t-[3px] border-t-[#87CEEB] rounded-md p-6"
              >
                <span className="inline-block text-xs font-bold px-2 py-0.5 bg-[#111111] text-white rounded-sm mb-3">
                  {val.code}
                </span>
                <h3 className="text-lg font-bold text-[#111111] mt-0 mb-2">{val.title}</h3>
                <p className="text-sm text-[#444444] m-0 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-white">
        <div className="container">
          <div className="bg-[#111111] text-white border-t-[3px] border-t-[#87CEEB] rounded-md p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#87CEEB] mb-2">
                Next Step
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white m-0 mb-2">
                Explore All 61 Products or Contact Our Team
              </h2>
              <p className="text-sm sm:text-base text-[#D4D4D4] m-0 leading-relaxed">
                Browse the complete catalogue or send your required dimensions, quantity, and
                installation location for manufacturing confirmation.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <ButtonLink to="/products" variant="primary" size="lg">
                Explore Products
                <ArrowRight size={17} />
              </ButtonLink>
              <ButtonLink to="/contact" variant="outline-light" size="lg">
                Contact Us
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
