import { useState } from 'react';
import { Shirt } from 'lucide-react';

interface LookbookImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPositionClass?: string;
}

export function LookbookImage({
  src,
  alt,
  className = '',
  objectPositionClass = 'object-center',
}: LookbookImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3F4F6] to-[#E5E7EB] text-[#4B5563] p-4 text-center ${className}`}
      >
        <Shirt className="w-7 h-7 stroke-[1.5] mb-2 text-[#111111]/60" />
        <span className="text-xs font-medium tracking-tight text-[#111111] line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${objectPositionClass} ${className}`}
      loading="lazy"
    />
  );
}
