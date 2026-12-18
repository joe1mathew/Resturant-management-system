'use client';

import { useEffect, useState } from 'react';
import { normalizeImageUrl } from '../lib/image-url';

type ProductImageProps = {
  src?: string | null;
  alt: string;
  className?: string;
  label?: string;
};

export default function ProductImage({ src, alt, className = '', label }: ProductImageProps) {
  const imageUrl = normalizeImageUrl(src);
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [imageUrl]);

  if (!imageUrl || failed) {
    return (
      <div className={`${className} flex items-center justify-center bg-surface-container-lowest text-on-surface-variant`} role="img" aria-label={alt || 'Product image unavailable'}>
        <span className="material-symbols-outlined" aria-hidden="true">image</span>
      </div>
    );
  }

  return (
    // Standard img keeps arbitrary Sheets URLs compatible without Next image host configuration.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imageUrl}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (process.env.NODE_ENV !== 'production') {
          let host = 'invalid URL';
          try { host = new URL(imageUrl).hostname; } catch { /* malformed source already falls back */ }
          console.warn('[product-image] Failed to load image', { product: label || alt, host });
        }
        setFailed(true);
      }}
    />
  );
}
