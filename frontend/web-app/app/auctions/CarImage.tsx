"use client";

import React, { useState } from "react";
import Image from "next/image";

type Props = {
  imageUrl: string;
};

export default function CarImage({ imageUrl }: Props) {
  const [loading, setLoading] = useState(true);

  if (!imageUrl || imageUrl === "") {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-200">
        <span className="text-gray-500">No image available</span>
      </div>
    );
  }

  return (
    <Image
      src={imageUrl}
      alt="Image of car"
      fill
      className={`
                object-cover
                duration-700
                ease-in-out
                ${loading ? "opacity-0 scale-110" : "opacity-100 scale-100"}
                `}
      priority
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      onLoad={() => setLoading(false)}
    />
  );
}
