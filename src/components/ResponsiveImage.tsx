import Image from "next/image";
import type { CSSProperties, Ref } from "react";

const responsiveAssets: Record<
    string,
    { width: number; height: number; widths: number[] }
> = {
    "/images/services/iot-access-control.jpg": {
        width: 4383,
        height: 6575,
        widths: [480, 640, 960, 1280, 1600, 1920, 2400],
    },
    "/images/services/iot-home-automation.jpg": {
        width: 7324,
        height: 4888,
        widths: [480, 640, 960, 1280, 1600, 1920, 2400],
    },
    "/images/services/iot-remote-control.jpg": {
        width: 4672,
        height: 7008,
        widths: [480, 640, 960, 1280, 1600, 1920, 2400],
    },
    "/images/services/iot-smart-interior.jpg": {
        width: 3840,
        height: 2160,
        widths: [480, 640, 960, 1280, 1600, 1920, 2400],
    },
    "/images/services/networking-technical.jpg": {
        width: 3872,
        height: 2581,
        widths: [480, 640, 960, 1280, 1600, 1920, 2400],
    },
    "/images/services/networking.jpg": { width: 1290, height: 860, widths: [480, 640, 960, 1280] },
    "/images/services/equipment.jpg": { width: 1290, height: 860, widths: [480, 640, 960, 1280] },
    "/images/services/iot-smart-home-hero.webp": { width: 1200, height: 673, widths: [480, 640, 960, 1200] },
    "/images/services/maintenance.jpg": { width: 1024, height: 738, widths: [480, 640, 960, 1024] },
    "/images/services/surveillance.jpg": { width: 1290, height: 860, widths: [480, 640, 960, 1280] },
    "/videos/hero-poster.jpg": { width: 1920, height: 1080, widths: [480, 640, 960, 1280, 1920] },
};

export function getResponsiveImageSet(src: string) {
    const asset = responsiveAssets[src];
    if (!asset) return null;

    const variants = asset.widths
        .filter((width) => width <= asset.width)
        .map((width) => {
            const path = `/images/optimized/${src.split("/").at(-1)?.replace(/\.[^.]+$/, "")}/${width}.webp`;
            return `${path} ${width}w`;
        })
        .join(", ");
    const fallbackWidth = asset.widths.filter((width) => width <= asset.width).at(-1) ?? asset.width;
    const fallback = `/images/optimized/${src.split("/").at(-1)?.replace(/\.[^.]+$/, "")}/${fallbackWidth}.webp`;

    return { ...asset, variants, fallback };
}

type ResponsiveImageProps = {
    src: string;
    alt: string;
    sizes: string;
    className?: string;
    style?: CSSProperties;
    priority?: boolean;
    onLoad?: React.ReactEventHandler<HTMLImageElement>;
    onError?: React.ReactEventHandler<HTMLImageElement>;
    imageRef?: Ref<HTMLImageElement>;
};

export default function ResponsiveImage({
    src,
    alt,
    sizes,
    className,
    style,
    priority = false,
    onLoad,
    onError,
    imageRef,
}: ResponsiveImageProps) {
    const asset = getResponsiveImageSet(src);

    if (!asset) {
        return (
            <Image
                src={src}
                alt={alt}
                fill
                sizes={sizes}
                priority={priority}
                className={className}
                style={style}
                onLoad={onLoad}
                onError={onError}
                ref={imageRef}
            />
        );
    }

    return (
        <>
            {priority && (
                <link
                    rel="preload"
                    as="image"
                    href={asset.fallback}
                    imageSrcSet={asset.variants}
                    imageSizes={sizes}
                    fetchPriority="high"
                />
            )}
            <picture>
            <source type="image/webp" srcSet={asset.variants} sizes={sizes} />
            <img
                src={asset.fallback}
                alt={alt}
                width={asset.width}
                height={asset.height}
                sizes={sizes}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : "auto"}
                decoding="async"
                className={`absolute inset-0 block h-full w-full ${className ?? ""}`}
                style={style}
                onLoad={onLoad}
                onError={onError}
                ref={imageRef}
            />
            </picture>
        </>
    );
}
