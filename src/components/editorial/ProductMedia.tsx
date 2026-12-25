"use client";

import type { MediaAsset } from "@/data/portfolio";
import { t } from "@/data/portfolio";
import { useLocale } from "@/context/PortfolioLocaleContext";

export function ProductImage({
  asset,
  priority = false,
  className = "",
}: {
  asset: MediaAsset;
  priority?: boolean;
  className?: string;
}) {
  const { locale } = useLocale();
  return (
    <figure className={`m-0 ${className}`}>
      <div className="overflow-hidden" style={{ borderRadius: "var(--radius-md)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset.src}
          alt={t(asset.alt, locale)}
          width={asset.width}
          height={asset.height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="zoom-media w-full h-auto block object-cover"
        />
      </div>
      {asset.caption && (
        <figcaption className="meta-label mt-2.5">
          {t(asset.caption, locale)}
        </figcaption>
      )}
    </figure>
  );
}
