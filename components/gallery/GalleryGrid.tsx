
"use client";

import { useEffect, useRef, useState } from "react";
import GalleryCard from "./GalleryCard";

type GalleryGridProps = {
  images: string[];
};

export default function GalleryGrid({ images }: GalleryGridProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);

  const selectedImage =
    selectedIndex !== null ? images[selectedIndex] : null;

  // Detect Google Drive video
  const isDriveVideo = selectedImage
    ? selectedImage.includes("drive.google.com")
    : false;

  // Detect local video
  const isVideo = selectedImage
    ? /\.(mp4|webm|ogg)$/i.test(selectedImage) || isDriveVideo
    : false;

  // =========================
  // CLOSE VIEWER
  // =========================

  const closeViewer = () => {
    setSelectedIndex(null);
    setZoom(1);
  };

  // =========================
  // NEXT IMAGE / VIDEO
  // =========================

  const nextImage = () => {
    if (selectedIndex === null) return;

    setSelectedIndex((selectedIndex + 1) % images.length);
    setZoom(1);
  };

  // =========================
  // PREVIOUS IMAGE / VIDEO
  // =========================

  const previousImage = () => {
    if (selectedIndex === null) return;

    setSelectedIndex(
      (selectedIndex - 1 + images.length) % images.length
    );

    setZoom(1);
  };

  // =========================
  // MOUSE / TRACKPAD ZOOM
  // =========================

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    // Zoom only for images and local videos
    if (isDriveVideo) return;

    setZoom((current) => {
      if (event.deltaY < 0) {
        return Math.min(current + 0.15, 3);
      }

      return Math.max(current - 0.15, 1);
    });
  };

  // =========================
  // SWIPE LEFT / RIGHT
  // =========================

  const touchX = useRef(0);

  const handleTouchEnd = (event: React.TouchEvent) => {
    const distance =
      event.changedTouches[0].clientX - touchX.current;

    if (Math.abs(distance) < 60) return;

    if (distance < 0) nextImage();
    else previousImage();
  };

  // =========================
  // KEYBOARD
  // =========================

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeViewer();
      }

      if (event.key === "ArrowRight") {
        nextImage();
      }

      if (event.key === "ArrowLeft") {
        previousImage();
      }

      if (event.key === "+" || event.key === "=") {
        setZoom((value) => Math.min(value + 0.15, 3));
      }

      if (event.key === "-") {
        setZoom((value) => Math.max(value - 0.15, 1));
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  // =========================
  // DISABLE PAGE SCROLL
  // =========================

  useEffect(() => {
    if (selectedIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedIndex]);

  return (
    <>
      {/* =========================
          PHOTO / VIDEO GRID
      ========================= */}

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {images.map((image, index) => (
          <div
            key={`${image}-${index}`}
            className="mb-5 break-inside-avoid"
          >
            <GalleryCard
              image={image}
              index={index}
              onClick={() => {
                setSelectedIndex(index);
                setZoom(1);
              }}
            />
          </div>
        ))}
      </div>

      {/* =========================
          FULLSCREEN VIEWER
      ========================= */}

      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
          onClick={closeViewer}
          onWheel={handleWheel}
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={handleTouchEnd}
        >
          {/* TOP BAR */}

          <div className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-5 py-5 md:px-8">
            <span className="text-[9px] tracking-[0.2em] text-white/50">
              {String((selectedIndex ?? 0) + 1).padStart(2, "0")}
              {" / "}
              {String(images.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={closeViewer}
              className="text-3xl font-light text-white/70 transition hover:text-white"
              aria-label="Close viewer"
            >
              ×
            </button>
          </div>

          {/* PREVIOUS */}

          {images.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                previousImage();
              }}
              className="absolute left-3 z-20 flex h-12 w-12 items-center justify-center text-2xl text-white/50 transition hover:text-white md:left-8"
              aria-label="Previous media"
            >
              ←
            </button>
          )}

          {/* MEDIA */}

          <div
            className={`flex max-h-[90vh] max-w-[90vw] items-center justify-center overflow-auto ${
              isDriveVideo ? "" : "cursor-zoom-in"
            }`}
            onClick={(event) => event.stopPropagation()}
          >
            {isDriveVideo ? (
              <iframe
                key={selectedImage}
                src={selectedImage}
                title="Cinematic Video"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="h-[80vh] w-[85vw] max-w-[1200px] rounded-lg border-0"
              />
            ) : isVideo ? (
              <video
                key={selectedImage}
                src={selectedImage}
                controls
                autoPlay
                loop
                playsInline
                controlsList="nodownload"
                disablePictureInPicture
                onContextMenu={(event) => event.preventDefault()}
                className="max-h-[88vh] max-w-[88vw] select-none object-contain transition-transform duration-200 ease-out"
                style={{
                  transform: `scale(${zoom})`,
                }}
              />
            ) : (
              <img
                src={selectedImage}
                alt={`Photograph ${(selectedIndex ?? 0) + 1}`}
                draggable={false}
                onContextMenu={(event) => event.preventDefault()}
                className="max-h-[88vh] max-w-[88vw] select-none object-contain transition-transform duration-200 ease-out"
                style={{
                  transform: `scale(${zoom})`,
                }}
              />
            )}
          </div>

          {/* NEXT */}

          {images.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                nextImage();
              }}
              className="absolute right-3 z-20 flex h-12 w-12 items-center justify-center text-2xl text-white/50 transition hover:text-white md:right-8"
              aria-label="Next media"
            >
              →
            </button>
          )}
        </div>
      )}
    </>
  );
}
