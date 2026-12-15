"use client";

import { useEffect, useRef } from "react";

export default function HeroVideo() {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = videoRef.current;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const mobileViewport = window.matchMedia("(max-width: 767px)");
        if (!video) return;

        let pendingMetadataHandler: (() => void) | null = null;

        const updateVideo = () => {
            if (reducedMotion.matches) {
                video.pause();
                if (pendingMetadataHandler) {
                    video.removeEventListener("loadedmetadata", pendingMetadataHandler);
                    pendingMetadataHandler = null;
                }
                if (video.hasAttribute("src")) {
                    video.removeAttribute("src");
                    video.load();
                }
                return;
            }

            const nextSource = mobileViewport.matches
                ? "/videos/hero-mobile.mp4"
                : "/videos/hero-desktop.mp4";

            // MediaQueryList only fires at the breakpoint, and this guard
            // prevents reloading the same rendition on repeated updates.
            if (video.getAttribute("src") === nextSource) return;

            if (pendingMetadataHandler) {
                video.removeEventListener("loadedmetadata", pendingMetadataHandler);
            }

            const resumeAt = video.currentTime;
            const shouldResume = video.autoplay || !video.paused;
            const handleMetadata = () => {
                video.removeEventListener("loadedmetadata", handleMetadata);
                if (video.getAttribute("src") !== nextSource) return;
                pendingMetadataHandler = null;
                if (Number.isFinite(resumeAt) && video.duration > 0) {
                    video.currentTime = Math.min(resumeAt, video.duration);
                }
                if (shouldResume) void video.play().catch(() => undefined);
            };

            pendingMetadataHandler = handleMetadata;
            video.addEventListener("loadedmetadata", handleMetadata, { once: true });
            video.src = nextSource;
            video.load();

            if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
                handleMetadata();
            }
        };

        const watch = (query: MediaQueryList) => {
            if (typeof query.addEventListener === "function") {
                query.addEventListener("change", updateVideo);
                return () => query.removeEventListener("change", updateVideo);
            }

            query.addListener(updateVideo);
            return () => query.removeListener(updateVideo);
        };

        updateVideo();
        const stopWatchingMotion = watch(reducedMotion);
        const stopWatchingViewport = watch(mobileViewport);
        return () => {
            stopWatchingMotion();
            stopWatchingViewport();
            if (pendingMetadataHandler) {
                video.removeEventListener("loadedmetadata", pendingMetadataHandler);
            }
        };
    }, []);

    return (
        <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster="/videos/hero-poster.jpg"
            preload="none"
            aria-hidden="true"
            className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        />
    );
}
