import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Product } from '../data/products';
import { ButtonLink } from './Button';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();
  const detailPath = `/products/${product.slug}`;

  const handleCardClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('a, button')) {
      return;
    }
    navigate(detailPath);
  };

  return (
    <article
      className="product-card cursor-pointer"
      onClick={handleCardClick}
    >
      <Link
        to={detailPath}
        className="product-card-media image-frame block"
        aria-label={`View specifications for ${product.code} ${product.name}`}
      >
        <span className="product-code-badge">{product.code}</span>
        {product.hasSpecialOrder4x10 && (
          <span className="product-special-badge">4 x 10 ft Special Order</span>
        )}
        <img
          src={product.image}
          alt={`${product.code} ${product.name} — AI-generated reference mockup`}
          loading="lazy"
        />
      </Link>

      <div className="product-card-body">
        <span className="product-cat-label">
          {product.categoryNumber} · {product.category}
        </span>

        <h3 className="product-card-title">
          <Link to={detailPath} className="hover:underline decoration-[#87CEEB] underline-offset-4">
            {product.name}
          </Link>
        </h3>

        <p className="product-card-desc">{product.description}</p>

        <div className="product-meta-list">
          <div>
            <strong>Variants:</strong> {product.variantsLabel}
          </div>
          <div>
            <strong>Sizes:</strong> {product.sizesLabel}
          </div>
          <div>
            <strong>Custom:</strong> {product.customOrderLabel}
          </div>
          <div>
            <strong>Usage:</strong> {product.usage.join(', ')}
          </div>
        </div>

        <div className="product-card-actions">
          <ButtonLink to={detailPath} variant="secondary" size="sm">
            Specs &amp; Sizes
          </ButtonLink>
          <ButtonLink
            to={`/get-in-touch?product=${encodeURIComponent(product.name)}&code=${encodeURIComponent(
              product.code
            )}`}
            variant="primary"
            size="sm"
          >
            Enquire
            <ArrowRight size={14} />
          </ButtonLink>
        </div>
      </div>
    </article>
  );
};
