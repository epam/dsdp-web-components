import React, { useEffect, useRef, useMemo } from 'react';

type SvgUrlImageProps = {
  url: string;
  onLoad?: () => void;
  className?: string;
};

export default function SvgUrlImage({ url, onLoad, className }: SvgUrlImageProps) {
  const svgContainerRef = useRef<HTMLDivElement>(null);
  const onLoadImage = useMemo(() => onLoad || (() => undefined), [onLoad]);
  useEffect(() => {
    const xhr = new XMLHttpRequest();
    const svgContainer = svgContainerRef.current;

    xhr.open('GET', url, true);
    xhr.responseType = 'document';
    xhr.onload = () => {
      const svgContent = xhr?.responseXML?.documentElement;
      if (svgContainer && svgContent) {
        svgContainer?.appendChild(svgContent);
        onLoadImage();
      }
    };

    xhr.send();

    return () => {
      if (svgContainer) {
        svgContainer.innerHTML = '';
      }
    };
  }, [onLoadImage, url]);

  return (
    <div className={className} ref={svgContainerRef} />
  );
}
