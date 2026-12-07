import { useState } from 'react';

export function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <svg viewBox="0 0 1200 600" role="img" aria-label={alt} className={`bg-stone-900 ${className}`}>
      <path d="M0 600 450 170h300l450 430" fill="#262626" />
      <path d="M450 170h300v220H450z" fill="#deddd6" />
      <path d="m200 0 250 600M1000 0 750 600M500 0v600M700 0v600" stroke="#777" />
    </svg>
  ) : <img src={src} alt={alt} onError={() => setFailed(true)} className={className} />;
}
