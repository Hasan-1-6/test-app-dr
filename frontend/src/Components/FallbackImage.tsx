import { useEffect, useState } from "react";

interface FallbackImageProps {
  src?: string;
  alt: string;
  className: string;
  imageClassName?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
  loading?: "eager" | "lazy";
}

/** Displays the supplied image and replaces failed/missing URLs with a branded placeholder. */
export default function FallbackImage({
  src,
  alt,
  className,
  imageClassName = "h-full w-full object-cover",
  fallbackLabel = "Image coming soon",
  fallbackIcon = "🛍️",
  loading = "lazy",
}: FallbackImageProps) {
  const [failed, setFailed] = useState(!src);

  useEffect(() => {
    setFailed(!src);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`${className} flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#F1F0EC] via-[#E9E5DC] to-[#DDD8CE]`}
        role="img"
        aria-label={alt || fallbackLabel}
      >
        <div className="flex flex-col items-center gap-2 px-3 text-center">
          <span aria-hidden="true" className="text-4xl sm:text-5xl">{fallbackIcon}</span>
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#77736B]">
            {fallbackLabel}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={`${className} ${imageClassName}`.trim()}
      onError={() => setFailed(true)}
      decoding="async"
    />
  );
}
