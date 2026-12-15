import Image from "next/image";
import type { CSSProperties } from "react";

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
};

type ResponsiveImageProps = {
    src: string;
    alt: string;
    sizes: string;
    className?: string;
    style?: CSSProperties;
    priority?: boolean;
};

export default function ResponsiveImage({
    src,
    alt,
    sizes,
    className,
    style,
    priority = false,
}: ResponsiveImageProps) {
    const asset = responsiveAssets[src];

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
            />
        );
    }

    const variants = asset.widths
        .filter((width) => width < asset.width)
        .map((width) => {
            const outputWidth = Math.min(width, asset.width);
            const path = `/images/optimized/${src.split("/").at(-1)?.replace(/\.[^.]+$/, "")}/${outputWidth}.webp`;
            return `${path} ${outputWidth}w`;
        })
        .join(", ");
    const fallbackWidth = Math.min(1280, asset.width);
    const fallback = `/images/optimized/${src.split("/").at(-1)?.replace(/\.[^.]+$/, "")}/${fallbackWidth}.webp`;

    return (
        <picture>
            <source type="image/webp" srcSet={variants} sizes={sizes} />
            <img
                src={fallback}
                alt={alt}
                width={asset.width}
                height={asset.height}
                sizes={sizes}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : "auto"}
                decoding="async"
                className={`absolute inset-0 block h-full w-full ${className ?? ""}`}
                style={style}
            />
        </picture>
    );
}
