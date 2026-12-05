"use client";

import Image from "next/image";
import { useState } from "react";
import { Package } from "lucide-react";
import { shopImageUrl } from "@/lib/schemas/shop";
import { cn } from "@/lib/utils";

type GalleryImage = {
  id: number;
  image_path: string;
  alt_text: string;
  is_primary: boolean;
};

export function ProductGallery({ images, productName }: { images: GalleryImage[]; productName: string }) {
  const [selected, setSelected] = useState(0);
  const current = images[selected] ?? images[0];
  const mainUrl = shopImageUrl(current?.image_path);

  return (
    <div className="space-y-3">
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-light">
        {mainUrl ? (
          <Image
            src={mainUrl}
            alt={current?.alt_text || productName}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-contain p-6"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <Package className="size-20 opacity-40" aria-hidden="true" />
          </div>
        )}
      </div>
      {images.length > 1 ? (
        <div className="grid grid-cols-5 gap-2">
          {images.map((image, idx) => {
            const thumbUrl = shopImageUrl(image.image_path);
            if (!thumbUrl) return null;
            return (
              <button
                key={image.id}
                type="button"
                onClick={() => setSelected(idx)}
                className={cn(
                  "relative aspect-square overflow-hidden rounded-xl border bg-light transition-all",
                  idx === selected ? "border-brand ring-2 ring-brand/30" : "border-border hover:border-navy/30",
                )}
              >
                <Image src={thumbUrl} alt={image.alt_text} fill sizes="100px" className="object-contain p-1.5" />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
