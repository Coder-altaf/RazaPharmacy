"use client";

import { useState } from "react";
import Image from "next/image";

interface Props {
  images: string[];
  name: string;
}

export default function ProductGallery({ images, name }: Props) {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="space-y-4">
      <div className="relative h-[350px] overflow-hidden rounded-2xl bg-gray-50 sm:h-[450px]">
        <Image
          src={images[selectedImage]}
          alt={name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain p-8"
        />
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setSelectedImage(index)}
            aria-label={`View image ${index + 1}`}
            className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-gray-50 ${
              selectedImage === index ? "border-blue-600" : "border-gray-200"
            }`}
          >
            <Image
              src={image}
              alt={`${name} ${index + 1}`}
              fill
              sizes="80px"
              className="object-contain p-2"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
