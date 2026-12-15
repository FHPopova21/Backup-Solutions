
"use client";

import { useEffect, useState } from "react";
import ResponsiveImage, { getResponsiveImageSet } from "./ResponsiveImage";

const slideSizes = "(max-width: 640px) 100vw, (max-width: 1024px) 90vw, (max-width: 1535px) 1024px, (max-width: 2560px) 1400px, 40vw";

const slides = [
    {
        src: "/images/services/maintenance-overview.jpeg",
        alt: "Работа по мрежова инфраструктура",
    },
    {
        src: "/images/services/surveillance.jpg",
        alt: "Монтаж на система за видеонаблюдение",
    },
    {
        src: "/images/services/cabinet.jpeg",
        alt: "Комуникационно оборудване",
    },
];

export default function AboutSlideshow() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [loadedSlides, setLoadedSlides] = useState<Set<number>>(
        () => new Set([0])
    );

    useEffect(() => {
        // Respect reduced motion accessibility settings
        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {
            return;
        }

        const nextIndex = (activeIndex + 1) % slides.length;
        const preloadTimer = window.setTimeout(() => {
            const preload = new window.Image();
            preload.onload = () => {
                setLoadedSlides((previous) => new Set(previous).add(nextIndex));
            };
            const responsiveSet = getResponsiveImageSet(slides[nextIndex].src);
            if (responsiveSet) {
                preload.sizes = slideSizes;
                preload.srcset = responsiveSet.variants;
                preload.src = responsiveSet.fallback;
            } else {
                preload.src = slides[nextIndex].src;
            }
        }, 1200);

        const timer = window.setTimeout(() => {
            setActiveIndex(
                (previous) => (previous + 1) % slides.length
            );
        }, 3000);

        return () => {
            window.clearTimeout(preloadTimer);
            window.clearTimeout(timer);
        };
    }, [activeIndex]);

    return (
        <div className="relative h-[240px] overflow-hidden rounded-xl bg-slate-100 sm:h-[340px] lg:h-[460px] 2xl:h-[540px] 3xl:h-[680px] 4xl:h-[760px]">

            {/* Smooth crossfade images */}
            {slides.map((slide, index) => loadedSlides.has(index) ? (
                <div
                    key={slide.src}
                    aria-hidden={index !== activeIndex}
                    className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out motion-reduce:transition-none ${index === activeIndex
                        ? "opacity-100"
                        : "opacity-0"
                        }`}
                >
                    <ResponsiveImage
                        src={slide.src}
                        alt={slide.alt}
                        sizes={slideSizes}
                        className="object-cover object-center"
                        priority={index === 0}
                    />
                </div>
            ) : null)}

            {/* Minimal slide indicators */}
            <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1">
                {slides.map((slide, index) => (
                    <button
                        key={slide.src}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        aria-label={`Покажи снимка ${index + 1}`}
                        aria-current={
                            activeIndex === index ? "true" : undefined
                        }
                        className="flex h-10 w-10 items-center justify-center"
                    >
                        <span
                            className={`block h-1 rounded-full transition-all duration-500 ${activeIndex === index
                                ? "w-8 bg-white"
                                : "w-3 bg-white/50"
                                }`}
                        />
                    </button>
                ))}
            </div>
        </div>
    );
}
