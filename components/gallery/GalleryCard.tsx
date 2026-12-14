
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import imageSizes from "@/data/image-sizes.json";

const sizes = imageSizes as unknown as Record<string, number[]>;

type GalleryCardProps = {
  image: string;
  index: number;
  onClick: () => void;
};

export default function GalleryCard({
  image,
  index,
  onClick,
}: GalleryCardProps) {
  const isDriveVideo = image.includes("drive.google.com");

  const isVideo =
    /\.(mp4|webm|ogg)$/i.test(image) || isDriveVideo;

  const driveFileId = isDriveVideo
    ? image.match(/\/file\/d\/([^/]+)/)?.[1]
    : null;

  const driveThumbnail = driveFileId
    ? `https://drive.google.com/thumbnail?id=${driveFileId}&sz=w1200`
    : "";

  const [thumbnailFailed, setThumbnailFailed] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });

    io.observe(video);

    return () => io.disconnect();
  }, []);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative block w-full overflow-hidden bg-black text-left"
    >
      {/* GOOGLE DRIVE VIDEO THUMBNAIL */}

      {isDriveVideo ? (
        <div className="relative aspect-video w-full overflow-hidden bg-neutral-900">
          {driveThumbnail && !thumbnailFailed ? (
            <img
              src={driveThumbnail}
              alt={`Cinematic video ${index + 1}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setThumbnailFailed(true)}
              className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-neutral-900 via-neutral-800 to-black">
              <span className="text-4xl text-white">▶</span>
              <span className="text-[10px] tracking-[0.3em] text-white/60">
                CINEMATIC FILM
              </span>
            </div>
          )}

          {!thumbnailFailed && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-black/30 text-2xl text-white backdrop-blur-sm transition duration-500 group-hover:scale-110 group-hover:bg-black/50">
                ▶
              </span>
            </div>
          )}
        </div>
      ) : isVideo ? (
        <video
          src={image}
          poster={image.replace(/\.mp4$/i, ".jpg")}
          muted
          loop
          ref={videoRef}
          playsInline
          preload="metadata"
          controls={false}
          controlsList="nodownload"
          onContextMenu={(e) => e.preventDefault()}
          className="block h-auto max-h-[80vh] w-full object-contain transition duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <Image
          src={image}
          alt={`Photograph ${index + 1}`}
          width={sizes[image]?.[0] ?? 1200}
          height={sizes[image]?.[1] ?? 1600}
          sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
          draggable={false}
          className="block h-auto w-full transition duration-700 ease-out group-hover:scale-[1.03]"
        />
      )}

      {/* HOVER OVERLAY */}

      <div className="pointer-events-none absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/20" />

      {/* NUMBER */}

      <span className="pointer-events-none absolute left-4 top-4 text-[9px] tracking-[0.2em] text-white/0 transition duration-300 group-hover:text-white/70">
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* VIDEO LABEL */}

      {isVideo && (
        <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-black/50 px-3 py-1 text-[9px] tracking-[0.15em] text-white/80 backdrop-blur-sm">
          VIDEO
        </span>
      )}

      {/* OPEN ICON */}

      <span className="pointer-events-none absolute bottom-4 right-4 text-lg text-white/0 transition duration-300 group-hover:text-white">
        ↗
      </span>
    </button>
  );
}
