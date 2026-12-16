"use client";

import { useEffect, useRef, useState } from "react";
import ResponsiveImage from "./ResponsiveImage";

export default function HeroVideo() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const posterRef = useRef<HTMLImageElement>(null);
    const [posterLoaded, setPosterLoaded] = useState(false);
    const [videoPlaying, setVideoPlaying] = useState(false);

    useEffect(() => {
        // The image may finish loading before React hydrates and attaches onLoad.
        // complete is also true for failed images, which should release the gate.
        if (posterRef.current?.complete) {
            setPosterLoaded(true);
        }
    }, []);

    useEffect(() => {
        const video = videoRef.current;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const mobileViewport = window.matchMedia("(max-width: 767px)");
        if (!video) return;

        let pendingMetadataHandler: (() => void) | null = null;

        const waitForMetadata = (
            nextSource: string,
            resumeAt: number,
            shouldResume: boolean
        ) => {
            if (pendingMetadataHandler) {
                video.removeEventListener("loadedmetadata", pendingMetadataHandler);
            }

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
        };

        const updateVideo = () => {
            if (!posterLoaded) return;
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

            // Reuse a stable rendition, but restore its metadata listener if
            // Strict Mode cleanup removed it before metadata became available.
            const resumeAt = video.currentTime;
            const shouldResume = video.autoplay || !video.paused;
            if (video.getAttribute("src") === nextSource) {
                if (pendingMetadataHandler) return;
                if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
                    if (shouldResume) void video.play().catch(() => undefined);
                } else {
                    waitForMetadata(nextSource, resumeAt, shouldResume);
                }
                return;
            }

            waitForMetadata(nextSource, resumeAt, shouldResume);
            video.src = nextSource;
            video.load();

            if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
                pendingMetadataHandler?.();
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
    }, [posterLoaded]);

    return (
        <>
            <ResponsiveImage
                src="/videos/hero-poster.jpg"
                alt=""
                sizes="(max-width: 767px) max(100vw, clamp(924px, 121svh, 1920px)), 100vw"
                priority
                imageRef={posterRef}
                onLoad={() => setPosterLoaded(true)}
                onError={() => setPosterLoaded(true)}
                className="object-cover object-center"
            />
            <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
                onPlaying={() => setVideoPlaying(true)}
                onWaiting={() => setVideoPlaying(false)}
                onPause={() => setVideoPlaying(false)}
                className={`absolute inset-0 z-0 h-full w-full object-cover object-center transition-opacity duration-700 ${videoPlaying ? "opacity-100" : "opacity-0"} motion-reduce:transition-none`}
            />
        </>
    );
}
