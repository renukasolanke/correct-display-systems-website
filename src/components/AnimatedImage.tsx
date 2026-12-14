import React, { useEffect, useRef, useState } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isFinePointerDesktop(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

/**
 * Resolves optimized responsive WebP sources (400w / 800w) for catalogue studio PNG paths
 * without modifying product data or image-to-product mappings.
 */
function getProductWebpSrcSet(src: string): string | null {
  const match = src.match(/^(\/images\/products\/.+)\.png$/i);
  if (!match) return null;
  const base = match[1];
  return `${base}-400.webp 400w, ${base}.webp 800w`;
}

interface BaseImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  sizes?: string;
  width?: number;
  height?: number;
  studioShadow?: boolean;
}

/**
 * Product & general image with opacity fade-in on load, WebP srcset delivery,
 * explicit intrinsic dimensions (zero CLS), and 400ms ease-in-out hover zoom (1 -> 1.045)
 * clipped inside an overflow-hidden container.
 */
export const ProductZoomImage: React.FC<BaseImageProps & { enableZoom?: boolean }> = ({
  src,
  alt,
  className = 'w-full h-full object-contain',
  containerClassName = 'w-full h-full',
  loading = 'lazy',
  enableZoom = true,
  sizes = '(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 320px',
  width = 800,
  height = 600,
  studioShadow,
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState<boolean>(false);
  const webpSrcSet = getProductWebpSrcSet(src);
  const applyStudioShadow = studioShadow ?? Boolean(webpSrcSet);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setLoaded(true);
      return;
    }
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const imgElement = (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
      className={`img-fade ${loaded ? 'is-loaded' : ''} ${
        enableZoom ? 'img-hover-zoom-target' : ''
      } ${applyStudioShadow ? 'img-studio-shadow' : ''} ${className}`.trim()}
    />
  );

  return (
    <div
      className={`img-animate-wrap ${
        enableZoom ? 'img-hover-zoom' : ''
      } ${containerClassName}`.trim()}
    >
      {webpSrcSet ? (
        <picture className="w-full h-full flex items-center justify-center">
          <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
          {imgElement}
        </picture>
      ) : (
        imgElement
      )}
    </div>
  );
};

/**
 * Hero image with ultra-subtle scroll parallax (+/- 4px) applied strictly to the <img>
 * element inside an overflow-hidden frame. Surrounding text and layout remain stationary.
 */
export const HeroParallaxImage: React.FC<BaseImageProps> = ({
  src,
  alt,
  className = 'w-full h-auto block',
  containerClassName = 'w-full overflow-hidden',
  loading = 'eager',
  width = 1200,
  height = 560,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [offsetY, setOffsetY] = useState<number>(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setLoaded(true);
      setOffsetY(0);
      return;
    }

    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      if (!containerRef.current || prefersReducedMotion()) return;
      if (window.innerWidth < 768) {
        setOffsetY(0);
        return;
      }

      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 800;
      const centerProgress = (rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight;
      // Restraint: +/- 4px micro-parallax so framing stays composed and crisp
      const clamped = Math.max(-4, Math.min(4, centerProgress * -6));
      setOffsetY(Number(clamped.toFixed(2)));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [src]);

  return (
    <div ref={containerRef} className={`img-animate-wrap ${containerClassName}`.trim()}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        style={{
          transform: `translate3d(0, ${offsetY}px, 0) scale(1.01)`,
        }}
        className={`img-fade img-parallax-target ${loaded ? 'is-loaded' : ''} ${className}`.trim()}
      />
    </div>
  );
};

interface ProductDetailImageProps {
  src: string;
  alt: string;
  gallery?: Array<{ src: string; alt: string; label?: string }>;
}

/**
 * Product Detail studio viewer featuring:
 * - High-res 800x600 studio framing in a strict 4:3 container with WebP srcset delivery
 * - Subtle mouse-follow tilt on desktop fine-pointer devices only (+/- 3deg, 1.04x zoom)
 * - Soft fade-in on load & smooth cross-transition when switching gallery images
 * - Explicit intrinsic dimensions (800x600) preventing layout shift
 */
export const ProductDetailImage: React.FC<ProductDetailImageProps> = ({
  src,
  alt,
  gallery,
}) => {
  const images = gallery && gallery.length > 0 ? gallery : [{ src, alt }];
  const [activeIndex, setActiveIndex] = useState(0);

  const currentItem = images[activeIndex] ?? images[0];
  const currentSrc = currentItem.src;
  const currentAlt = currentItem.alt;
  const currentWebpSrcSet = getProductWebpSrcSet(currentSrc);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number; hovering: boolean }>({
    rx: 0,
    ry: 0,
    hovering: false,
  });

  useEffect(() => {
    setActiveIndex(0);
  }, [src]);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setLoaded(true);
      return;
    }
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [currentSrc]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || !isFinePointerDesktop() || !containerRef.current) {
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    // Minimal corporate studio tilt (max +/- 3deg)
    const ry = Number((relX * 6).toFixed(2));
    const rx = Number((-relY * 6).toFixed(2));
    setTilt({ rx, ry, hovering: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovering: false });
  };

  const mainImg = (
    <img
      ref={imgRef}
      key={currentSrc}
      src={currentSrc}
      alt={currentAlt}
      width={800}
      height={600}
      loading="eager"
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
      style={{
        transform: tilt.hovering
          ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale3d(1.04, 1.04, 1.04)`
          : 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      }}
      className={`w-full h-full object-contain img-fade img-tilt-target ${
        currentWebpSrcSet ? 'img-studio-shadow' : ''
      } ${loaded ? 'is-loaded' : ''}`}
    />
  );

  return (
    <div>
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="img-animate-wrap p-6 sm:p-8 bg-white flex items-center justify-center aspect-[4/3]"
        style={{ perspective: '1000px' }}
      >
        {currentWebpSrcSet ? (
          <picture className="w-full h-full flex items-center justify-center">
            <source
              type="image/webp"
              srcSet={currentWebpSrcSet}
              sizes="(max-width: 1024px) 92vw, 520px"
            />
            {mainImg}
          </picture>
        ) : (
          mainImg
        )}
      </div>

      {images.length > 1 && (
        <div className="flex flex-wrap gap-2 px-4 py-3 bg-white border-t border-[#E2E2E2]">
          {images.map((item, idx) => {
            const thumbWebp = getProductWebpSrcSet(item.src);
            const thumbImg = (
              <img
                src={item.src}
                alt={item.alt}
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain img-hover-zoom-target"
              />
            );
            return (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View image ${idx + 1}: ${item.label || item.alt}`}
                className={`img-hover-zoom w-16 h-12 p-1 rounded-sm border bg-white cursor-pointer overflow-hidden transition-colors ${
                  idx === activeIndex
                    ? 'border-[#111111] ring-2 ring-[#87CEEB]'
                    : 'border-[#E2E2E2] hover:border-[#87CEEB]'
                }`}
              >
                {thumbWebp ? (
                  <picture className="w-full h-full flex items-center justify-center">
                    <source type="image/webp" srcSet={thumbWebp} sizes="64px" />
                    {thumbImg}
                  </picture>
                ) : (
                  thumbImg
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
