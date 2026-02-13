import Image from "next/image";
import { Badge } from "@radix-ui/themes";

type CardSize = "extra-small" | "small" | "medium" | "large";
type AspectRatio = "1:1" | "3:2" | "16:9";
type MediaTag = "video" | "audio";

interface CardProps {
  href: string;
  imageSrc: string;
  imageAlt: string;
  title?: string;
  description?: string;
  tag?: string;
  mediaTag?: MediaTag;
  cta?: string;
  meta?: string;
  size?: CardSize;
  aspectRatio?: AspectRatio;
  external?: boolean;
}

const sizeClasses: Record<CardSize, string> = {
  "extra-small": "mzp-c-card-xs",
  small: "mzp-c-card-sm",
  medium: "mzp-c-card-md",
  large: "mzp-c-card-lg",
};

const aspectClasses: Record<AspectRatio, string> = {
  "1:1": "aspect-square",
  "3:2": "aspect-[3/2]",
  "16:9": "aspect-video",
};

export default function Card({
  href,
  imageSrc,
  imageAlt,
  title,
  description,
  tag,
  mediaTag,
  cta,
  meta,
  size = "small",
  aspectRatio = "16:9",
  external = false,
}: CardProps) {
  const sizeClass = sizeClasses[size];
  const aspectClass = aspectClasses[aspectRatio];

  const linkProps = external
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  return (
    <a
      href={href}
      className={`card group block overflow-hidden rounded border border-gray-800 bg-gray-950 transition-all duration-300 hover:border-gray-600 ${sizeClass}`}
      {...linkProps}
    >
      {/* Image */}
      <div className={`relative w-full overflow-hidden bg-gray-900 ${aspectClass}`}>
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes={
            size === "large"
              ? "(max-width: 768px) 100vw, 930px"
              : size === "medium"
                ? "(max-width: 768px) 100vw, 600px"
                : "(max-width: 768px) 100vw, 450px"
          }
        />
      </div>

      {/* Content */}
      <div className="p-4">
        {tag && (
          <div className="mb-2 flex items-center gap-1.5">
            {mediaTag === "video" && (
              <svg className="inline-block h-3 w-3 text-gray-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
            {mediaTag === "audio" && (
              <svg className="inline-block h-3 w-3 text-gray-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
              </svg>
            )}
            <Badge variant="outline" color="gray" size="1">
              {tag}
            </Badge>
          </div>
        )}

        {title && (
          <h3 className="font-editorial text-base font-normal text-gray-200 transition-colors group-hover:text-white">
            {title}
          </h3>
        )}

        {description && (
          <p className="mt-1.5 text-[13px] leading-relaxed text-gray-500 line-clamp-3">
            {description}
          </p>
        )}

        {cta && (
          <span className="mt-3 inline-flex items-center gap-1 text-[13px] text-gray-400 transition-all duration-200 group-hover:gap-2 group-hover:text-white">
            {cta}
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </span>
        )}

        {meta && (
          <p className="mt-3 border-t border-gray-800 pt-3 text-[11px] uppercase tracking-wider text-gray-600">
            {meta}
          </p>
        )}
      </div>
    </a>
  );
}
