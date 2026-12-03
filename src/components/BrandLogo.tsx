import React from 'react';

interface BrandLogoProps {
  className?: string;
  alt?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = 'w-12 h-12',
  alt = 'โลโก้บริษัท ไก่นำโชค จำกัด',
}) => {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label={alt}
      className={`${className} rounded-full shrink-0`}
    >
      <circle cx="32" cy="32" r="31" fill="#A1000C" stroke="#FDC425" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="26" fill="none" stroke="#FDC425" strokeOpacity="0.45" strokeWidth="1" />
      {/* Stylized Golden Rooster Emblem */}
      <path
        d="M35 16c-1.8-2.4-5.2-2.6-6.8-.4-1.2-1.1-3.4-.6-3.8 1.2-1.8.2-2.8 2-2 3.6 1.5 1.1 3.4 1.5 5.2 1.2-1.8 2.8-2.8 6.4-2.2 10.1-3.8-.5-7.4-2.8-9.4-6.4-1 3.4-.2 7.2 2 9.8-2-.3-3.8-1.4-5-3 0 3.7 2.2 7.1 5.6 8.6-1.4.4-2.9.4-4.2-.1 1.4 3 4.4 5 7.9 5.3 2.5.2 4.9-.5 6.8-1.9v5.2h-2.8v2.2h9.2v-2.2h-2.8v-6.4c3.4-2.1 5.6-5.9 5.6-10.2 0-4.2-1.7-7.7-4.4-9.9l3.1-1.3-2.5-2.6c1.5-.8 2.2-2.4 1.5-3.9-.6-1.1-2-1.6-3.1-1.1z"
        fill="#FDC425"
      />
      <circle cx="35.5" cy="21" r="1.2" fill="#A1000C" />
    </svg>
  );
};
