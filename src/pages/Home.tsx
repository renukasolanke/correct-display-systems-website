import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  CATEGORIES,
  IMAGE_SOURCE_NOTICE,
  PRODUCTS,
  SIZING_POLICY,
} from '../data/products';
import { HeroParallaxImage, ProductZoomImage } from '../components/AnimatedImage';
import { ButtonLink } from '../components/Button';
import { SectionTitle } from '../components/SectionTitle';

const FEATURED_PRODUCT_IDS = [1, 2, 9, 25, 33, 35, 42, 49];

const WHY_CHOOSE_PRODUCTS = [
  {
    code: '01',
    title: '61 Distinct Product Configurations',
    description:
      'Separated clearly across writing boards, stand assemblies, notice cabinets, sliding channel tracks, glass/acrylic panels, planners, and stands.',
  },
  {
    code: '02',
    title: 'Standard Through 4 x 8 ft & Special Orders',
    description:
      'Applicable boards support standard formats up to 4 x 8 ft, with 4 x 10 ft quoted as Special Order after construction, seam, and logistics review.',
  },
  {
    code: '03',
    title: 'Custom Sizing As Per Order',
    description:
      'Non-consumable boards, frames, and MS stands can be specified to custom dimensions subject to manufacturing confirmation.',
  },
  {
    code: '04',
    title: 'Verified Specification Review',
    description:
      'Every enquiry undergoes manufacturing review for surface material, magnetic property, stand stability, and availability prior to order acceptance.',
  },
];

const APPLICATIONS = [
  {
    name: 'Schools & Colleges',
    summary:
      'Green chalkboards, black chalkboards, graph writing boards, school timetable boards, combination boards, and fabric or felt notice boards.',
  },
  {
    name: 'Offices',
    summary:
      'Dry-erase white marker boards, magnetic notice boards, weekly and monthly planners, key holder boards, and wall-mounted acrylic displays.',
  },
  {
    name: 'Training Centres',
    summary:
      'Double-sided and revolving stand boards, movable wheeled marker boards, tripod easels, and flip-chart stand assemblies.',
  },
  {
    name: 'Corporate Spaces',
    summary:
      'Frameless and magnetic glass boards, glass planner boards, lobby information boards, and conference room writing systems.',
  },
  {
    name: 'Institutions & Industry',
    summary:
      'Horizontal sliding aluminium channel systems, lockable acrylic/glass-door notice cabinets, safety information boards, and exhibition panels.',
  },
];

export const Home: React.FC = () => {
  useEffect(() => {
    document.title = 'Correct Display Systems | Writing, Notice & Display Board Manufacturer';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Correct Display Systems supplies 61 writing boards, boards with stands, notice and display boards, sliding aluminium channel boards, glass and acrylic boards, office planners, and stands.'
      );
    }
  }, []);

  const featuredProducts = useMemo(
    () =>
      FEATURED_PRODUCT_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
        (p): p is NonNullable<typeof p> => Boolean(p)
      ),
    []
  );

  return (
    <div>
      {/* 1. Hero Section with Manufacturing Banner Visual */}
      <section className="bg-white border-b border-[#E2E2E2] py-12 lg:py-16">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className="section-eyebrow">Correct Display Systems</span>
            <h1 className="mt-2 mb-4 text-3xl sm:text-4xl lg:text-[2.7rem] font-bold tracking-tight text-[#111111] leading-[1.15]">
              Industrial Writing, Notice &amp; Display Board Solutions
            </h1>
            <p className="mb-6 text-base sm:text-lg text-[#444444] leading-relaxed max-w-xl">
              Correct Display Systems supplies 61 active writing boards, stand-mounted assemblies,
              notice cabinets, sliding aluminium channel systems, glass and acrylic panels, office
              planners, and accessories across 7 specialized categories.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <ButtonLink to="/products" variant="primary" size="lg">
                Explore All 61 Products
                <ArrowRight size={17} />
              </ButtonLink>
              <ButtonLink to="/contact" variant="secondary" size="lg">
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
            <div className="border border-[#E2E2E2] border-t-4 border-t-[#87CEEB] rounded-md overflow-hidden bg-[#111111] shadow-sm">
              <HeroParallaxImage
                src="/images/banners/hero-banner.svg"
                alt="Correct Display Systems writing boards, sliding aluminium channels, notice cabinets, and stand systems overview"
                loading="eager"
                width={1200}
                height={560}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Short Company Overview */}
      <section className="py-12 bg-[#F8F9FA] border-b border-[#E2E2E2]">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <SectionTitle
              eyebrow="Company Overview"
              title="Structured Display Supply for Education, Offices &amp; Industry"
            />
            <p className="text-sm sm:text-base text-[#444444] leading-relaxed m-0 max-w-3xl">
              From school green chalkboards and magnetic marker boards to horizontal sliding track
              systems and enclosed notice cabinets, our catalogue separates every construction
              clearly by surface, stand type, standard size, 4 x 10 ft Special Order status, and
              custom-order eligibility.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <ButtonLink to="/about" variant="secondary" size="md">
              About Correct Display Systems
              <ArrowRight size={15} />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 3. Featured Product Categories */}
      <section className="section bg-white border-b border-[#E2E2E2]">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-2">
            <SectionTitle
              eyebrow="Product Categories"
              title="Seven Specialized Product Groups"
              subtitle="Select any category to open its dedicated product range page."
            />
            <Link
              to="/products"
              className="text-sm font-semibold text-[#111111] hover:underline decoration-[#87CEEB] underline-offset-4 mb-6"
            >
              Browse all 61 products →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                to={`/products/category/${category.id}`}
                className="category-card text-left border border-[#E2E2E2] hover:border-[#87CEEB] hover:bg-[#F2FAFD] rounded-md p-4 transition-colors flex flex-col bg-white"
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
              </Link>
            ))}

            <Link
              to="/products"
              className="text-left border border-[#111111] bg-[#111111] text-white rounded-md p-5 transition-colors flex flex-col justify-between hover:bg-[#222222]"
            >
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-sm mb-3 bg-[#87CEEB] text-[#111111]">
                  Full Catalogue
                </span>
                <h3 className="text-lg font-bold mb-2 text-white">All 61 Active Products</h3>
                <p className="text-sm text-[#E0E0E0]">
                  Search and filter the complete Correct Display Systems product directory on the
                  Products page.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#87CEEB]">
                Open Products Page
                <ArrowRight size={15} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Featured Products */}
      <section className="section section-white">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-2">
            <SectionTitle
              eyebrow="Featured Products"
              title="Selected Boards &amp; Stand Systems"
              subtitle="Highlights from across our 7 categories. Open any product to view confirmed options and send an enquiry."
            />
            <Link
              to="/products"
              className="text-sm font-semibold text-[#111111] hover:underline decoration-[#87CEEB] underline-offset-4 mb-6"
            >
              View all 61 products →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <article
                key={product.id}
                className="border border-[#E2E2E2] border-t-[3px] border-t-[#87CEEB] rounded-md bg-white flex flex-col overflow-hidden hover:border-[#111111] transition-colors"
              >
                <Link
                  to={`/products/${product.slug}`}
                  className="image-frame block"
                  aria-label={`View details for ${product.code} ${product.name}`}
                >
                  <span className="product-code-badge">{product.code}</span>
                  <ProductZoomImage
                    src={product.image}
                    alt={`${product.code} ${product.name} (${product.category}) — catalogue reference mockup`}
                    loading="lazy"
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 280px"
                  />
                </Link>
                <div className="p-4 flex flex-col flex-1 gap-2">
                  <span className="product-cat-label">{product.category}</span>
                  <h3 className="text-base font-bold text-[#111111] m-0">
                    <Link
                      to={`/products/${product.slug}`}
                      className="hover:underline decoration-[#87CEEB] underline-offset-4"
                    >
                      {product.name}
                    </Link>
                  </h3>
                  <p className="text-sm text-[#444444] flex-1 m-0">{product.description}</p>
                  <div className="pt-2">
                    <ButtonLink
                      to={`/products/${product.slug}`}
                      variant="primary"
                      size="sm"
                      fullWidth
                    >
                      View Details
                      <ArrowRight size={14} />
                    </ButtonLink>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 mb-0 text-xs text-[#666666]">{IMAGE_SOURCE_NOTICE}</p>
        </div>
      </section>

      {/* 5. Why Choose Our Products */}
      <section className="section bg-white border-b border-[#E2E2E2]">
        <div className="container">
          <SectionTitle
            eyebrow="Why Choose Our Products"
            title="Clear Specifications &amp; Sizing Governance"
            subtitle="Structured product options confirmed by our manufacturing team prior to order finalization."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            {WHY_CHOOSE_PRODUCTS.map((item) => (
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

      {/* 6. Applications */}
      <section className="section section-white">
        <div className="container">
          <SectionTitle
            eyebrow="Applications"
            title="Used Across Educational, Corporate &amp; Industrial Environments"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {APPLICATIONS.map((sector) => (
              <div
                key={sector.name}
                className="bg-white border border-[#E2E2E2] border-l-[3px] border-l-[#87CEEB] rounded-md p-5 flex flex-col gap-2"
              >
                <h3 className="text-base font-bold text-[#111111] m-0">{sector.name}</h3>
                <p className="text-sm text-[#444444] m-0 leading-relaxed">{sector.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Call To Action */}
      <section className="section bg-white">
        <div className="container">
          <div className="bg-[#111111] text-white border-t-[3px] border-t-[#87CEEB] rounded-md p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#87CEEB] mb-2">
                Custom &amp; Bulk Enquiries
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white m-0 mb-2">
                Ready to Specify Your Display or Writing Boards?
              </h2>
              <p className="text-sm sm:text-base text-[#D4D4D4] m-0 leading-relaxed">
                Browse all 61 supplied products or contact our team with required dimensions,
                quantity, mounting type, and delivery location.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <ButtonLink to="/products" variant="primary" size="lg">
                View Products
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
