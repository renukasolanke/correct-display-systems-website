import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  CATEGORIES,
  EXCLUDED_PRODUCTS,
  IMAGE_SOURCE_NOTICE,
  SIZING_POLICY,
} from '../data/products';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ButtonLink } from '../components/Button';
import { SectionTitle } from '../components/SectionTitle';

const COMPANY_VALUES = [
  {
    code: '01',
    title: 'Specification Accuracy',
    description:
      'Every product is listed with exact catalogue naming, available surface variants, standard dimensions, and custom-size eligibility without unverified claims.',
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
      'Board assemblies, sliding channels, stands, and notice cabinets are matched directly to classrooms, corporate interiors, industrial plants, and institutional corridors.',
  },
];

const VERIFIED_CAPABILITIES = [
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
    title: 'Stocked-SKU Consumable Supply',
    detail:
      'Consumable accessories (#56 Magnetic Duster, #57 White Board Marker, #58 Board Magnets, #59 Board Cleaning Kit, and #60 Notice Board Push Pins) are supplied per stocked SKU.',
  },
];

export const AboutUs: React.FC = () => {
  return (
    <>
      {/* 1. Dedicated Dark Corporate Page Hero */}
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
                Company Profile &amp; Governance
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-white m-0 mb-4 leading-[1.15]">
                About Correct Display Systems
              </h1>
              <p className="text-base sm:text-lg text-[#D4D4D4] m-0 leading-relaxed max-w-3xl">
                Correct Display Systems supplies a structured 61-product range of writing boards,
                stand-mounted assemblies, notice cases, sliding aluminium channel systems, glass and
                acrylic panels, office planners, and display accessories across 7 specialized
                categories.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <ButtonLink
                to="/#catalogue"
                state={{ scrollTo: 'catalogue' }}
                variant="primary"
                size="md"
              >
                Explore Products
                <ArrowRight size={16} />
              </ButtonLink>
              <ButtonLink to="/get-in-touch" variant="outline-light" size="md">
                Get In Touch
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Background & Identity */}
      <section className="section bg-white border-b border-[#E2E2E2]">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="border border-[#E2E2E2] border-t-4 border-t-[#87CEEB] rounded-md bg-white p-4">
              <img
                src="/images/company/workshop-overview.svg"
                alt="Correct Display Systems catalogue architecture overview"
                className="w-full h-auto rounded-sm"
              />
              <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-[#E2E2E2]">
                <div className="flex flex-col items-center gap-1.5 bg-[#F8F9FA] p-2.5 rounded-sm border border-[#E2E2E2]">
                  <img
                    src="/images/products/01-green-chalk-board.png"
                    alt="#01 Green Chalk Board"
                    className="h-14 w-auto object-contain"
                  />
                  <span className="text-[11px] font-semibold text-[#111111] text-center">
                    #01 Writing Boards
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1.5 bg-[#F8F9FA] p-2.5 rounded-sm border border-[#E2E2E2]">
                  <img
                    src="/images/products/14-magnetic-revolving-white-board.png"
                    alt="#14 Magnetic Revolving White Board"
                    className="h-14 w-auto object-contain"
                  />
                  <span className="text-[11px] font-semibold text-[#111111] text-center">
                    #14 Revolving Stands
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1.5 bg-[#F8F9FA] p-2.5 rounded-sm border border-[#E2E2E2]">
                  <img
                    src="/images/products/31-single-aluminium-channel-board.png"
                    alt="#31 Single Aluminium Channel Board"
                    className="h-14 w-auto object-contain"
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
              eyebrow="Company Introduction &amp; Identity"
              title="Structured Product Classification Without Ambiguity"
            />
            <p className="text-sm sm:text-base text-[#444444] leading-relaxed mb-4">
              Correct Display Systems maintains an explicit separation between distinct board
              constructions—keeping wall-mounted writing boards, fixed and mobile MS stands,
              revolving double-sided frames, enclosed acrylic/glass notice cases, horizontal
              sliding aluminium channel systems, glass/acrylic panels, and accessories as clearly
              numbered SKUs (`#01`–`#61`).
            </p>
            <p className="text-sm sm:text-base text-[#444444] leading-relaxed mb-6">
              Catalogue listings serve as structured product selections for schools, colleges,
              corporate offices, training centres, hospitals, factories, and fabricators. Before any
              order is confirmed, our team verifies material, magnetic backing, stand stability,
              seams, and availability directly with manufacturing.
            </p>
            <div className="notice-box text-xs sm:text-sm">
              <strong>Strict Governance Standard:</strong> Correct Display Systems does not publish
              unverified capacity claims, invented prices, or excluded board types.
            </div>
          </div>
        </div>
      </section>

      {/* 3. Product & Business Overview (Tabular Matrix) */}
      <section className="section section-white">
        <div className="container">
          <SectionTitle
            eyebrow="Product &amp; Business Overview"
            title="Seven Supplied Product Categories"
            subtitle="Inspect how our 61 active products are organized across functional groups."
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
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-14 h-12 object-contain border border-[#E2E2E2] rounded-sm bg-white p-1"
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
                      to={`/?category=${encodeURIComponent(cat.name)}#catalogue`}
                      state={{ scrollTo: 'catalogue' }}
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
              For complete clarity, the following 13 board types listed in the catalogue governance
              brief are not supplied or advertised:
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

      {/* 4. Verified Manufacturing & Supply Capabilities */}
      <section className="section bg-white border-b border-[#E2E2E2]">
        <div className="container">
          <SectionTitle
            eyebrow="Verified Capabilities &amp; Sizing Rules"
            title="Supply &amp; Sizing Capabilities"
            subtitle="All dimensions and custom builds follow our verified catalogue policies."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            {VERIFIED_CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="border border-[#E2E2E2] border-l-[3px] border-l-[#87CEEB] rounded-md p-5 bg-[#F8F9FA]"
              >
                <h3 className="text-base font-bold text-[#111111] mt-0 mb-2">{cap.title}</h3>
                <p className="text-sm text-[#444444] m-0 leading-relaxed">{cap.detail}</p>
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

      {/* 5. Company Values */}
      <section className="section section-white">
        <div className="container">
          <SectionTitle
            eyebrow="Company Values"
            title="How We Work With Buyers &amp; Institutions"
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

      {/* 6. Call To Action */}
      <section className="section bg-white">
        <div className="container">
          <div className="bg-[#111111] text-white border-t-[3px] border-t-[#87CEEB] rounded-md p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#87CEEB] mb-2">
                Next Step
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white m-0 mb-2">
                Explore Our 61 Products or Request a Custom Quotation
              </h2>
              <p className="text-sm sm:text-base text-[#D4D4D4] m-0 leading-relaxed">
                Browse the complete catalogue or send your exact dimensions and installation
                requirements directly to our team.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <ButtonLink
                to="/#catalogue"
                state={{ scrollTo: 'catalogue' }}
                variant="primary"
                size="lg"
              >
                Explore Products
                <ArrowRight size={17} />
              </ButtonLink>
              <ButtonLink to="/get-in-touch" variant="outline-light" size="lg">
                Contact Our Team
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
