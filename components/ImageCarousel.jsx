"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gridUrl } from "@/lib/imageUrls";

// Home background. The home-carousel folder is no longer migrated, so the
// carousel cycles through the most recent photos passed in by the page.
// It uses the small -grid variant because the image is blurred and dimmed anyway.
export default function ImageCarousel({ images = [] }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (images.length === 0) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  if (images.length === 0) return null;

  return (
    <div className="opacity-50">
      <AnimatePresence>
        <motion.img
          key={currentImageIndex}
          src={gridUrl(images[currentImageIndex].key)}
          alt=""
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute top-0 left-0 w-full h-full object-cover blur-xs"
        />
      </AnimatePresence>
    </div>
  );
}
