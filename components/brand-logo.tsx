import { useId } from 'react';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
}

/**
 * Custom Foliotech geometric leaf-tech emblem and wordmark.
 */
export function BrandLogo({ variant = 'header' }: BrandLogoProps) {
  const gradientId = useId();
  const isFooter = variant === 'footer';

  return (
    <a
      className={isFooter ? 'logo footer-logo' : 'logo'}
      href="#top"
      aria-label="Foliotech home"
    >
      <svg
        className="logo-mark"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#19bd60" />
            <stop offset="100%" stopColor="#078b41" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="38" height="38" rx="10" fill={`url(#${gradientId})`} />
        <rect
          x="1.75"
          y="1.75"
          width="36.5"
          height="36.5"
          rx="9.25"
          stroke="#ffffff"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
        <path
          d="M12 29.5V15C12 11.96 14.46 9.5 17.5 9.5H28.5C28.5 13.09 25.59 16 22 16H16.8V29.5C16.8 30.33 16.13 31 15.3 31H13.5C12.67 31 12 30.33 12 29.5Z"
          fill="#ffffff"
        />
        <rect x="16.8" y="19" width="8.4" height="4.2" rx="2.1" fill="#ffffff" fillOpacity="0.92" />
        <circle cx="28.2" cy="21.1" r="2.3" fill="#f4cc25" />
      </svg>
      <span className="logo-wordmark">
        <span>Folio</span>
        <strong>tech</strong>
        <i aria-hidden="true" />
      </span>
    </a>
  );
}
