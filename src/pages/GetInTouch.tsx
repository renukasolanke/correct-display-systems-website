import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Product, PRODUCTS } from '../data/products';
import { ProductZoomImage } from '../components/AnimatedImage';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { COMPANY_CONTACT_CONFIG, ContactForm } from '../components/ContactForm';

export const GetInTouch: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);

  useEffect(() => {
    document.title = 'Get In Touch | Correct Display Systems';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Contact Correct Display Systems for writing board, stand board, notice board, sliding channel, and custom-size enquiries.'
      );
    }
  }, []);

  const contactItems = [
    { label: 'Company', value: COMPANY_CONTACT_CONFIG.companyName },
    { label: 'Phone', value: COMPANY_CONTACT_CONFIG.phone || 'To be configured' },
    { label: 'WhatsApp', value: COMPANY_CONTACT_CONFIG.whatsapp || 'To be configured' },
    { label: 'Email', value: COMPANY_CONTACT_CONFIG.email || 'To be configured' },
    { label: 'Office Address', value: COMPANY_CONTACT_CONFIG.officeAddress || 'To be configured' },
    { label: 'Working Hours', value: COMPANY_CONTACT_CONFIG.workingHours || 'To be configured' },
  ];

  return (
    <div>
      {/* Sky-Blue Tinted Contact Hero */}
      <section className="bg-[#F2FAFD] border-b border-[#87CEEB] py-10 lg:py-14">
        <div className="container">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Get In Touch' }]}
            className="mb-5"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <span className="section-eyebrow">Enquiry &amp; Quotation Desk</span>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#111111] mt-2 mb-3 leading-[1.15]">
                Get In Touch With Correct Display Systems
              </h1>
              <p className="text-base text-[#444444] m-0 leading-relaxed max-w-2xl">
                Submit your selected product, required dimensions, quantity, location, and
                mounting or installation requirements for manufacturing review.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:underline decoration-[#111111] underline-offset-4"
              >
                Browse All 61 Products
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Form + Context Column */}
      <section className="section bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <ContactForm onSelectedProductChange={setSelectedProduct} />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Selected Product Context */}
            <div className="border border-[#E2E2E2] rounded-md p-5 bg-[#F8F9FA]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#555555]">
                  Selected Catalogue Product
                </span>
                <Link
                  to={`/products/${selectedProduct.slug}`}
                  className="text-xs font-semibold text-[#111111] hover:underline decoration-[#87CEEB] underline-offset-4"
                >
                  View Product Page →
                </Link>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-white border border-[#E2E2E2] rounded-sm p-2 shrink-0 flex items-center justify-center">
                  <ProductZoomImage
                    src={selectedProduct.image}
                    alt={`${selectedProduct.code} ${selectedProduct.name} — catalogue reference mockup`}
                    loading="eager"
                    sizes="80px"
                  />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#111111]">
                    {selectedProduct.code} · {selectedProduct.category}
                  </div>
                  <div className="text-base font-bold text-[#111111] mt-0.5">
                    {selectedProduct.name}
                  </div>
                  <p className="text-xs text-[#444444] mt-1 mb-0">
                    {selectedProduct.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Editable Company Contact Information */}
            <div className="border border-[#E2E2E2] border-t-[3px] border-t-[#87CEEB] rounded-md p-5 bg-white">
              <h2 className="text-base font-bold text-[#111111] mt-0 mb-1">
                Company Contact Information
              </h2>
              <p className="text-xs text-[#555555] mt-0 mb-4">
                Configured via editable fields in <code>COMPANY_CONTACT_CONFIG</code>.
              </p>

              <dl className="m-0 divide-y divide-[#E2E2E2] text-sm">
                {contactItems.map((item) => (
                  <div
                    key={item.label}
                    className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1"
                  >
                    <dt className="font-semibold text-[#111111]">{item.label}</dt>
                    <dd className="m-0 text-[#444444]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Backend Integration Notice */}
            <div className="notice-box text-xs sm:text-sm">
              <strong>Backend Integration Notice:</strong> Form validation is active on this page,
              and actual enquiry delivery requires configuring a backend API endpoint or email
              handler in <code>COMPANY_CONTACT_CONFIG</code>.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
