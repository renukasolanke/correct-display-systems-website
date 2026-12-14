import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ButtonLink } from '../components/Button';

export const NotFound: React.FC = () => {
  useEffect(() => {
    document.title = 'Page Not Found (404) | Correct Display Systems';
  }, []);

  return (
    <section className="section bg-white">
      <div className="container">
        <Breadcrumbs
          items={[{ label: 'Home', to: '/' }, { label: '404 — Page Not Found' }]}
          className="mb-6"
        />

        <div className="border border-[#E2E2E2] border-t-4 border-t-[#87CEEB] rounded-md p-8 sm:p-10 max-w-2xl bg-[#F8F9FA]">
          <span className="inline-block text-xs font-bold uppercase tracking-widest px-2.5 py-1 bg-[#111111] text-[#87CEEB] rounded-sm mb-3">
            404 Error
          </span>
          <h1 className="text-3xl font-bold text-[#111111] mt-0 mb-3">Page Not Found</h1>
          <p className="text-base text-[#444444] mb-6 leading-relaxed">
            The requested page or product URL could not be found. Browse all 61 supplied products,
            explore our 7 product categories, or contact our team directly.
          </p>

          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/" variant="primary" size="md">
              <ArrowLeft size={16} />
              Go to Home
            </ButtonLink>
            <ButtonLink to="/products" variant="secondary" size="md">
              Browse 61 Products
              <ArrowRight size={16} />
            </ButtonLink>
            <ButtonLink to="/contact" variant="secondary" size="md">
              Get In Touch
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
};
