import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, Check, Copy, Send } from 'lucide-react';
import { CATEGORIES, Product, PRODUCTS, ProductCategory } from '../data/products';
import { Button } from './Button';

/**
 * Editable company contact and integration configuration.
 * Populate these fields with verified company details before live deployment.
 */
export interface CompanyContactConfig {
  companyName: string;
  phone: string;
  whatsapp: string;
  email: string;
  officeAddress: string;
  workingHours: string;
  enquiryApiEndpoint: string;
}

export const COMPANY_CONTACT_CONFIG: CompanyContactConfig = {
  companyName: 'Correct Display Systems',
  phone: '',
  whatsapp: '',
  email: '',
  officeAddress: '',
  workingHours: '',
  enquiryApiEndpoint: '',
};

export interface EnquiryFormState {
  fullName: string;
  mobileOrWhatsapp: string;
  email: string;
  companyOrInstitution: string;
  cityOrLocation: string;
  productCategory: ProductCategory;
  productName: string;
  variantChoice: string;
  sizeMode: 'standard' | 'special-4x10' | 'custom';
  standardSize: string;
  customHeight: string;
  customWidth: string;
  dimensionUnits: 'ft' | 'in' | 'cm' | 'mm';
  quantity: string;
  mountingOrInstallation: string;
  additionalMessage: string;
}

export interface EnquirySubmissionPayload {
  fullName: string;
  mobileOrWhatsapp: string;
  normalizedIndianMobile: string;
  email: string;
  companyOrInstitution: string;
  cityOrLocation: string;
  productCategory: ProductCategory;
  productCode: string;
  productName: string;
  variantChoice: string;
  requiredDimensions: string;
  quantity: number;
  mountingOrInstallation: string;
  additionalMessage: string;
  submittedAtIso: string;
}

type FormErrors = Partial<Record<keyof EnquiryFormState, string>>;

type SubmissionResult =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'not-connected'; payload: EnquirySubmissionPayload }
  | { status: 'sent'; payload: EnquirySubmissionPayload }
  | { status: 'error'; message: string };

/**
 * Validates Indian 10-digit mobile numbers (allowing optional +91 / 91 / 0 prefix, spaces, or hyphens).
 */
export function normalizeIndianMobile(input: string): string | null {
  const digitsOnly = input.replace(/[\s\-().]/g, '');
  let national = digitsOnly;

  if (national.startsWith('+91')) {
    national = national.slice(3);
  } else if (national.startsWith('91') && national.length === 12) {
    national = national.slice(2);
  } else if (national.startsWith('0') && national.length === 11) {
    national = national.slice(1);
  }

  if (/^[6-9]\d{9}$/.test(national)) {
    return `+91 ${national.slice(0, 5)} ${national.slice(5)}`;
  }
  return null;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

interface ContactFormProps {
  onSelectedProductChange?: (product: Product) => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ onSelectedProductChange }) => {
  const [searchParams] = useSearchParams();

  const resolveInitialProduct = (): Product => {
    const paramCode = searchParams.get('code')?.trim();
    const paramName = searchParams.get('product')?.trim();

    if (paramCode) {
      const byCode = PRODUCTS.find((p) => p.code.toLowerCase() === paramCode.toLowerCase());
      if (byCode) return byCode;
    }
    if (paramName) {
      const byName = PRODUCTS.find((p) => p.name.toLowerCase() === paramName.toLowerCase());
      if (byName) return byName;
    }
    return PRODUCTS[0];
  };

  const initialProductObj = resolveInitialProduct();
  const paramVariant = searchParams.get('variant')?.trim() || '';
  const paramSize = searchParams.get('size')?.trim() || '';

  const resolveInitialSizeMode = (
    prod: Product,
    sizeStr: string
  ): EnquiryFormState['sizeMode'] => {
    if (sizeStr === '4 x 10 ft (Special Order)' && prod.hasSpecialOrder4x10) {
      return 'special-4x10';
    }
    if (
      sizeStr.startsWith('Custom Size - As Per Order') &&
      prod.customOrderAllowed &&
      !prod.isConsumableAccessory
    ) {
      return 'custom';
    }
    return 'standard';
  };

  const [form, setForm] = useState<EnquiryFormState>(() => {
    const mode = resolveInitialSizeMode(initialProductObj, paramSize);
    return {
      fullName: '',
      mobileOrWhatsapp: '',
      email: '',
      companyOrInstitution: '',
      cityOrLocation: '',
      productCategory: initialProductObj.category,
      productName: initialProductObj.name,
      variantChoice:
        paramVariant && initialProductObj.variants.includes(paramVariant)
          ? paramVariant
          : initialProductObj.variants[0] || '',
      sizeMode: mode,
      standardSize:
        mode === 'standard' &&
        paramSize &&
        initialProductObj.standardSizes.includes(paramSize)
          ? paramSize
          : initialProductObj.standardSizes[0] || '',
      customHeight: '',
      customWidth: '',
      dimensionUnits: 'ft',
      quantity: '1',
      mountingOrInstallation: 'Wall-Mounted (Supply Only)',
      additionalMessage: '',
    };
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionResult>({ status: 'idle' });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const paramCode = searchParams.get('code')?.trim();
    const paramName = searchParams.get('product')?.trim();
    if (!paramCode && !paramName) return;

    const matched =
      (paramCode &&
        PRODUCTS.find((p) => p.code.toLowerCase() === paramCode.toLowerCase())) ||
      (paramName &&
        PRODUCTS.find((p) => p.name.toLowerCase() === paramName.toLowerCase()));

    if (matched) {
      const nextVariant = searchParams.get('variant')?.trim() || '';
      const nextSize = searchParams.get('size')?.trim() || '';
      const nextMode = resolveInitialSizeMode(matched, nextSize);

      setForm((prev) => ({
        ...prev,
        productCategory: matched.category,
        productName: matched.name,
        variantChoice:
          nextVariant && matched.variants.includes(nextVariant)
            ? nextVariant
            : matched.variants[0] || '',
        sizeMode: nextMode,
        standardSize:
          nextMode === 'standard' && nextSize && matched.standardSizes.includes(nextSize)
            ? nextSize
            : matched.standardSizes[0] || '',
      }));
      setSubmission({ status: 'idle' });
    }
  }, [searchParams]);

  const productsInCategory = useMemo(
    () => PRODUCTS.filter((p) => p.category === form.productCategory),
    [form.productCategory]
  );

  const selectedProductObj = useMemo(
    () => PRODUCTS.find((p) => p.name === form.productName) ?? productsInCategory[0] ?? PRODUCTS[0],
    [form.productName, productsInCategory]
  );

  useEffect(() => {
    onSelectedProductChange?.(selectedProductObj);
  }, [selectedProductObj, onSelectedProductChange]);

  const handleCategoryChange = (newCategory: ProductCategory) => {
    const matching = PRODUCTS.filter((p) => p.category === newCategory);
    const firstProd = matching[0] ?? PRODUCTS[0];

    setForm((prev) => ({
      ...prev,
      productCategory: newCategory,
      productName: firstProd.name,
      variantChoice: firstProd.variants[0] || '',
      standardSize: firstProd.standardSizes[0] || '',
      sizeMode: 'standard',
    }));
    setErrors((prev) => ({ ...prev, productCategory: undefined, productName: undefined }));
  };

  const handleProductChange = (newProductName: string) => {
    const nextProd = PRODUCTS.find((p) => p.name === newProductName) ?? PRODUCTS[0];
    setForm((prev) => ({
      ...prev,
      productCategory: nextProd.category,
      productName: nextProd.name,
      variantChoice: nextProd.variants[0] || '',
      standardSize: nextProd.standardSizes[0] || '',
      sizeMode:
        (!nextProd.customOrderAllowed || nextProd.isConsumableAccessory) &&
        prev.sizeMode === 'custom'
          ? 'standard'
          : !nextProd.hasSpecialOrder4x10 && prev.sizeMode === 'special-4x10'
          ? 'standard'
          : prev.sizeMode,
    }));
    setErrors((prev) => ({ ...prev, productName: undefined }));
  };

  const validateForm = (): { valid: boolean; normalizedMobile: string } => {
    const nextErrors: FormErrors = {};

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const normalizedMobile = normalizeIndianMobile(form.mobileOrWhatsapp);
    if (!form.mobileOrWhatsapp.trim()) {
      nextErrors.mobileOrWhatsapp = 'Mobile or WhatsApp number is required.';
    } else if (!normalizedMobile) {
      nextErrors.mobileOrWhatsapp =
        'Enter a valid 10-digit Indian mobile number (starting with 6–9, optional +91 prefix).';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!isValidEmail(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.cityOrLocation.trim()) {
      nextErrors.cityOrLocation = 'Please enter your city or delivery location.';
    }

    if (!form.productCategory) {
      nextErrors.productCategory = 'Please select a product category.';
    }

    if (!form.productName) {
      nextErrors.productName = 'Please select a product.';
    }

    if (form.sizeMode === 'standard' && !form.standardSize.trim()) {
      nextErrors.standardSize = 'Please select a standard size or format.';
    }

    if (form.sizeMode === 'custom') {
      const h = Number(form.customHeight);
      const w = Number(form.customWidth);
      if (!form.customHeight.trim() || Number.isNaN(h) || h <= 0) {
        nextErrors.customHeight = 'Enter a valid positive height.';
      }
      if (!form.customWidth.trim() || Number.isNaN(w) || w <= 0) {
        nextErrors.customWidth = 'Enter a valid positive width.';
      }
    }

    const qty = Number(form.quantity);
    if (!form.quantity.trim() || !Number.isInteger(qty) || qty < 1) {
      nextErrors.quantity = 'Enter a whole-number quantity of 1 or more.';
    }

    setErrors(nextErrors);
    return {
      valid: Object.keys(nextErrors).length === 0,
      normalizedMobile: normalizedMobile || '',
    };
  };

  const buildDimensionsSummary = (): string => {
    if (form.sizeMode === 'special-4x10') {
      return '4 x 10 ft (Special Order — subject to construction, seams & logistics confirmation)';
    }
    if (form.sizeMode === 'custom') {
      return `${form.customHeight.trim()} x ${form.customWidth.trim()} ${form.dimensionUnits} (Custom Size — subject to manufacturing confirmation)`;
    }
    return form.standardSize;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { valid, normalizedMobile } = validateForm();
    if (!valid) return;

    const payload: EnquirySubmissionPayload = {
      fullName: form.fullName.trim(),
      mobileOrWhatsapp: form.mobileOrWhatsapp.trim(),
      normalizedIndianMobile: normalizedMobile,
      email: form.email.trim(),
      companyOrInstitution: form.companyOrInstitution.trim(),
      cityOrLocation: form.cityOrLocation.trim(),
      productCategory: selectedProductObj.category,
      productCode: selectedProductObj.code,
      productName: selectedProductObj.name,
      variantChoice: form.variantChoice,
      requiredDimensions: buildDimensionsSummary(),
      quantity: Number(form.quantity),
      mountingOrInstallation: form.mountingOrInstallation,
      additionalMessage: form.additionalMessage.trim(),
      submittedAtIso: new Date().toISOString(),
    };

    const endpoint = COMPANY_CONTACT_CONFIG.enquiryApiEndpoint.trim();
    if (!endpoint) {
      setSubmission({ status: 'not-connected', payload });
      return;
    }

    try {
      setSubmission({ status: 'submitting' });
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        throw new Error(`Server returned status ${res.status}`);
      }
      setSubmission({ status: 'sent', payload });
    } catch (err) {
      setSubmission({
        status: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to submit enquiry right now. Please try again.',
      });
    }
  };

  const formatPlainTextSummary = (p: EnquirySubmissionPayload) =>
    [
      `Correct Display Systems — Product Enquiry`,
      `Full Name: ${p.fullName}`,
      `Mobile / WhatsApp: ${p.normalizedIndianMobile}`,
      `Email: ${p.email}`,
      `Company / Institution: ${p.companyOrInstitution || 'Not specified'}`,
      `City / Location: ${p.cityOrLocation}`,
      `Product Category: ${p.productCategory}`,
      `Product: ${p.productCode} ${p.productName}`,
      `Variant / Surface: ${p.variantChoice}`,
      `Required Dimensions: ${p.requiredDimensions}`,
      `Quantity: ${p.quantity}`,
      `Mounting / Stand / Installation: ${p.mountingOrInstallation}`,
      `Additional Message: ${p.additionalMessage || 'None'}`,
    ].join('\n');

  const handleCopySummary = async (p: EnquirySubmissionPayload) => {
    try {
      await navigator.clipboard.writeText(formatPlainTextSummary(p));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="border border-[#E2E2E2] border-t-4 border-t-[#87CEEB] rounded-md bg-white p-6 sm:p-8 shadow-sm">
      {submission.status === 'not-connected' && (
        <div className="space-y-4" role="status" aria-live="polite">
          <div className="border border-[#87CEEB] bg-[#F2FAFD] rounded-md p-4">
            <div className="flex items-start gap-2.5">
              <AlertCircle size={20} className="text-[#111111] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-base font-bold text-[#111111] m-0 mb-1">
                  Enquiry Validated — Live Submission Not Yet Connected
                </h3>
                <p className="text-sm text-[#444444] m-0 leading-relaxed">
                  Your form entries passed validation, but no backend API or email endpoint is
                  currently connected to transmit enquiries automatically. No enquiry has been sent
                  yet.
                </p>
              </div>
            </div>
          </div>

          <div className="border border-[#E2E2E2] rounded-md overflow-hidden">
            <div className="px-4 py-2.5 bg-[#111111] text-white text-xs font-bold uppercase tracking-wider">
              Prepared Enquiry Summary
            </div>
            <pre className="m-0 p-4 bg-[#F8F9FA] text-xs sm:text-sm text-[#111111] whitespace-pre-wrap font-sans leading-relaxed">
              {formatPlainTextSummary(submission.payload)}
            </pre>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={() => handleCopySummary(submission.payload)}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Copied Summary' : 'Copy Enquiry Summary'}
            </Button>
            {COMPANY_CONTACT_CONFIG.email && (
              <a
                href={`mailto:${encodeURIComponent(
                  COMPANY_CONTACT_CONFIG.email
                )}?subject=${encodeURIComponent(
                  `Product Enquiry: ${submission.payload.productCode} ${submission.payload.productName}`
                )}&body=${encodeURIComponent(formatPlainTextSummary(submission.payload))}`}
                className="btn btn-secondary"
              >
                Open in Email Client
              </a>
            )}
            <Button
              variant="secondary"
              size="md"
              onClick={() => setSubmission({ status: 'idle' })}
            >
              Edit Form Details
            </Button>
          </div>
        </div>
      )}

      {submission.status === 'sent' && (
        <div className="border border-[#87CEEB] bg-[#F2FAFD] rounded-md p-6" role="status">
          <h3 className="text-lg font-bold text-[#111111] mt-0 mb-2">Enquiry Submitted</h3>
          <p className="text-sm text-[#444444] mb-4">
            Your enquiry for{' '}
            <strong>
              {submission.payload.productCode} {submission.payload.productName}
            </strong>{' '}
            (Qty: {submission.payload.quantity}) has been transmitted.
          </p>
          <Button
            variant="primary"
            size="md"
            onClick={() => setSubmission({ status: 'idle' })}
          >
            Submit Another Enquiry
          </Button>
        </div>
      )}

      {(submission.status === 'idle' ||
        submission.status === 'submitting' ||
        submission.status === 'error') && (
        <form onSubmit={handleSubmit} noValidate>
          <h2 className="text-xl font-bold text-[#111111] mt-0 mb-5">
            Product &amp; Custom Requirement Form
          </h2>

          {submission.status === 'error' && (
            <div className="notice-box mb-5" role="alert">
              <strong>Submission Error:</strong> {submission.message}
            </div>
          )}

          {Object.keys(errors).length > 0 && (
            <div className="notice-box mb-5" role="alert">
              Please review the highlighted fields below before submitting.
            </div>
          )}

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="fullName">1. Full Name *</label>
              <input
                id="fullName"
                type="text"
                required
                className="form-control"
                placeholder="Enter full name"
                value={form.fullName}
                aria-invalid={Boolean(errors.fullName)}
                onChange={(e) => {
                  setForm({ ...form, fullName: e.target.value });
                  if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                }}
              />
              {errors.fullName && (
                <span className="text-xs font-semibold text-[#111111] bg-[#E5F5FC] px-2 py-1 rounded-sm">
                  {errors.fullName}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="mobileOrWhatsapp">2. Mobile Number / WhatsApp *</label>
              <input
                id="mobileOrWhatsapp"
                type="tel"
                required
                className="form-control"
                placeholder="10-digit Indian mobile (e.g. 9876543210)"
                value={form.mobileOrWhatsapp}
                aria-invalid={Boolean(errors.mobileOrWhatsapp)}
                onChange={(e) => {
                  setForm({ ...form, mobileOrWhatsapp: e.target.value });
                  if (errors.mobileOrWhatsapp) {
                    setErrors({ ...errors, mobileOrWhatsapp: undefined });
                  }
                }}
              />
              {errors.mobileOrWhatsapp && (
                <span className="text-xs font-semibold text-[#111111] bg-[#E5F5FC] px-2 py-1 rounded-sm">
                  {errors.mobileOrWhatsapp}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="email">3. Email Address *</label>
              <input
                id="email"
                type="email"
                required
                className="form-control"
                placeholder="name@company.com"
                value={form.email}
                aria-invalid={Boolean(errors.email)}
                onChange={(e) => {
                  setForm({ ...form, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: undefined });
                }}
              />
              {errors.email && (
                <span className="text-xs font-semibold text-[#111111] bg-[#E5F5FC] px-2 py-1 rounded-sm">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="companyOrInstitution">4. Company / Institution Name</label>
              <input
                id="companyOrInstitution"
                type="text"
                className="form-control"
                placeholder="School, college, office, or organization"
                value={form.companyOrInstitution}
                onChange={(e) =>
                  setForm({ ...form, companyOrInstitution: e.target.value })
                }
              />
            </div>

            <div className="form-field full">
              <label htmlFor="cityOrLocation">5. City / Location *</label>
              <input
                id="cityOrLocation"
                type="text"
                required
                className="form-control"
                placeholder="City and State for delivery / installation"
                value={form.cityOrLocation}
                aria-invalid={Boolean(errors.cityOrLocation)}
                onChange={(e) => {
                  setForm({ ...form, cityOrLocation: e.target.value });
                  if (errors.cityOrLocation) {
                    setErrors({ ...errors, cityOrLocation: undefined });
                  }
                }}
              />
              {errors.cityOrLocation && (
                <span className="text-xs font-semibold text-[#111111] bg-[#E5F5FC] px-2 py-1 rounded-sm">
                  {errors.cityOrLocation}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="productCategory">6. Product Category *</label>
              <select
                id="productCategory"
                className="form-control"
                value={form.productCategory}
                onChange={(e) => handleCategoryChange(e.target.value as ProductCategory)}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.number}. {cat.name} ({cat.count})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="productName">7. Product Name *</label>
              <select
                id="productName"
                className="form-control"
                value={form.productName}
                onChange={(e) => handleProductChange(e.target.value)}
              >
                {productsInCategory.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.code} {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="variantChoice">Surface / Variant Option</label>
              <select
                id="variantChoice"
                className="form-control"
                value={form.variantChoice}
                onChange={(e) => setForm({ ...form, variantChoice: e.target.value })}
              >
                {selectedProductObj.variants.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="quantity">9. Quantity *</label>
              <input
                id="quantity"
                type="number"
                min={1}
                required
                className="form-control"
                value={form.quantity}
                aria-invalid={Boolean(errors.quantity)}
                onChange={(e) => {
                  setForm({ ...form, quantity: e.target.value });
                  if (errors.quantity) setErrors({ ...errors, quantity: undefined });
                }}
              />
              {errors.quantity && (
                <span className="text-xs font-semibold text-[#111111] bg-[#E5F5FC] px-2 py-1 rounded-sm">
                  {errors.quantity}
                </span>
              )}
            </div>

            <div className="form-field full">
              <label htmlFor="sizeMode">8. Required Dimensions *</label>
              <select
                id="sizeMode"
                className="form-control"
                value={form.sizeMode}
                onChange={(e) =>
                  setForm({
                    ...form,
                    sizeMode: e.target.value as EnquiryFormState['sizeMode'],
                  })
                }
              >
                <option value="standard">Standard Catalogue Size</option>
                {selectedProductObj.hasSpecialOrder4x10 && (
                  <option value="special-4x10">
                    4 x 10 ft (Special Order — requires construction &amp; logistics confirmation)
                  </option>
                )}
                {selectedProductObj.customOrderAllowed &&
                  !selectedProductObj.isConsumableAccessory && (
                    <option value="custom">
                      Custom Size - As Per Order (Subject to manufacturing confirmation)
                    </option>
                  )}
              </select>
              {selectedProductObj.isConsumableAccessory && (
                <small className="text-xs text-[#555555]">
                  Consumable accessories are supplied per stocked SKU; custom-size options do not
                  apply.
                </small>
              )}
            </div>

            {form.sizeMode === 'standard' && (
              <div className="form-field full">
                <label htmlFor="standardSize">Select Standard Size / Format *</label>
                <select
                  id="standardSize"
                  className="form-control"
                  value={form.standardSize}
                  onChange={(e) => setForm({ ...form, standardSize: e.target.value })}
                >
                  {selectedProductObj.standardSizes.map((sz) => (
                    <option key={sz} value={sz}>
                      {sz}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {form.sizeMode === 'special-4x10' && (
              <div className="form-field full">
                <div className="notice-box text-xs sm:text-sm">
                  <strong>4 x 10 ft Special Order:</strong> Cannot be manufactured as a single 8 x 4
                  ft sheet. Requires quotation confirmation for joined or multiple-panel
                  construction, seams, transport logistics, and fitting.
                </div>
              </div>
            )}

            {form.sizeMode === 'custom' && (
              <>
                <div className="form-field">
                  <label htmlFor="customHeight">Custom Height *</label>
                  <input
                    id="customHeight"
                    type="text"
                    required
                    className="form-control"
                    placeholder="e.g. 4"
                    value={form.customHeight}
                    aria-invalid={Boolean(errors.customHeight)}
                    onChange={(e) => {
                      setForm({ ...form, customHeight: e.target.value });
                      if (errors.customHeight) {
                        setErrors({ ...errors, customHeight: undefined });
                      }
                    }}
                  />
                  {errors.customHeight && (
                    <span className="text-xs font-semibold text-[#111111] bg-[#E5F5FC] px-2 py-1 rounded-sm">
                      {errors.customHeight}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="customWidth">Custom Width *</label>
                  <input
                    id="customWidth"
                    type="text"
                    required
                    className="form-control"
                    placeholder="e.g. 7.5"
                    value={form.customWidth}
                    aria-invalid={Boolean(errors.customWidth)}
                    onChange={(e) => {
                      setForm({ ...form, customWidth: e.target.value });
                      if (errors.customWidth) {
                        setErrors({ ...errors, customWidth: undefined });
                      }
                    }}
                  />
                  {errors.customWidth && (
                    <span className="text-xs font-semibold text-[#111111] bg-[#E5F5FC] px-2 py-1 rounded-sm">
                      {errors.customWidth}
                    </span>
                  )}
                </div>

                <div className="form-field full">
                  <label htmlFor="dimensionUnits">Dimension Units</label>
                  <select
                    id="dimensionUnits"
                    className="form-control"
                    value={form.dimensionUnits}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        dimensionUnits: e.target.value as EnquiryFormState['dimensionUnits'],
                      })
                    }
                  >
                    <option value="ft">Feet (ft)</option>
                    <option value="in">Inches (in)</option>
                    <option value="cm">Centimetres (cm)</option>
                    <option value="mm">Millimetres (mm)</option>
                  </select>
                </div>
              </>
            )}

            <div className="form-field full">
              <label htmlFor="mountingOrInstallation">
                10. Mounting / Stand / Installation Requirements
              </label>
              <select
                id="mountingOrInstallation"
                className="form-control"
                value={form.mountingOrInstallation}
                onChange={(e) =>
                  setForm({ ...form, mountingOrInstallation: e.target.value })
                }
              >
                <option value="Wall-Mounted (Supply Only)">Wall-Mounted (Supply Only)</option>
                <option value="Wall-Mounted (Supply + Site Installation)">
                  Wall-Mounted (Supply + Site Installation)
                </option>
                <option value="Fixed MS Stand">Fixed MS Stand</option>
                <option value="Movable Stand With Castor Wheels">
                  Movable Stand With Castor Wheels
                </option>
                <option value="Revolving Frame">Revolving Frame</option>
                <option value="Tripod / Easel Stand">Tripod / Easel Stand</option>
                <option value="Aluminium Sliding Channel Track">
                  Aluminium Sliding Channel Track
                </option>
                <option value="Site Inspection & Measurement Needed">
                  Site Inspection &amp; Measurement Needed
                </option>
                <option value="Not Applicable (Accessory / Profile)">
                  Not Applicable (Accessory / Profile)
                </option>
              </select>
            </div>

            <div className="form-field full">
              <label htmlFor="additionalMessage">11. Additional Message</label>
              <textarea
                id="additionalMessage"
                rows={4}
                className="form-control"
                placeholder="Specify custom grid headings, fabric colour preference, lockable option, delivery timeline, or wall constraints..."
                value={form.additionalMessage}
                onChange={(e) =>
                  setForm({ ...form, additionalMessage: e.target.value })
                }
              />
            </div>
          </div>

          <div className="mt-6">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={submission.status === 'submitting'}
            >
              <Send size={16} />
              {submission.status === 'submitting'
                ? 'Submitting Enquiry...'
                : 'Submit Enquiry'}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};
