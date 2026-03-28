import React, { useEffect, useRef, useMemo } from 'react';

type Base64ToSvgProps = {
  logoBase64: string;
  onLoad?: () => void;
  className?: string;
};

export default function Base64ToSvg({ logoBase64, onLoad, className }: Base64ToSvgProps) {
  const svgContainerRef = useRef<HTMLDivElement>(null);
  const onLoadImage = useMemo(() => onLoad || (() => undefined), [onLoad]);
  useEffect(() => {
    const svgContainer = svgContainerRef.current;

    if (svgContainer) {
      const decodedSvg = atob(logoBase64);
      const svgElement = new DOMParser().parseFromString(decodedSvg, 'image/svg+xml').documentElement;

      svgContainer.appendChild(svgElement);
      onLoadImage();
    }

    return () => {
      if (svgContainer) {
        svgContainer.innerHTML = '';
      }
    };
  }, [logoBase64, onLoadImage]);

  return <div className={className} ref={svgContainerRef} />;
}
