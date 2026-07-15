"use client";

import { useEffect, useRef, useState } from "react";

type LazyVideoProps = {
  className?: string;
  src: string;
  poster?: string;
};

export default function LazyVideo({ className, src, poster }: LazyVideoProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || shouldLoad) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "360px 0px" },
    );

    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={wrapperRef} className="lazy-video-shell">
      {shouldLoad ? (
        <video className={className} autoPlay muted loop playsInline controls preload="none" poster={poster}>
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        <div className={`${className ?? ""} lazy-video-poster`} style={poster ? { backgroundImage: `url(${poster})` } : undefined}>
          <span>Project film</span>
        </div>
      )}
    </div>
  );
}
