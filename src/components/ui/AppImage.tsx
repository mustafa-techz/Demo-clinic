"use client";

import Image, { ImageProps } from "next/image";
import { useState, useEffect } from "react";

interface AppImageProps extends Omit<ImageProps, "onError"> {
  fallbackSrc?: string;
  containerClassName?: string;
}

export default function AppImage({
  src,
  alt,
  fallbackSrc = "/assets/images/no_image.png",
  containerClassName = "",
  className = "",
  fill,
  ...props
}: AppImageProps) {
  const [imgSrc, setImgSrc] = useState<typeof src>(src);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setImgSrc(src);
    setIsLoading(true);
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-background-secondary ${containerClassName} ${fill ? "w-full h-full" : ""}`}>
      {isLoading && (
        <div className="absolute inset-0 animate-pulse bg-brand-primary/5 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-brand-primary/25 border-t-brand-primary animate-spin" />
        </div>
      )}
      <Image
        {...props}
        src={imgSrc || fallbackSrc}
        alt={alt}
        fill={fill}
        className={`transition-all duration-700 ease-out ${
          isLoading ? "scale-105 blur-md" : "scale-100 blur-0"
        } ${className}`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setImgSrc(fallbackSrc);
          setIsLoading(false);
        }}
      />
    </div>
  );
}
