"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useVelocity, useSpring } from "framer-motion";
import { gridUrl } from "@/lib/imageUrls";

// Fallback aspect ratio when the manifest has no dimensions (3:2 landscape).
const FALLBACK_W = 800;
const FALLBACK_H = 533;

export default function GridImage({ image, index, sizes, onClick }) {
  const [loaded, setLoaded] = useState(false);

  const mouseX = useMotionValue(0);
  const velocityX = useVelocity(mouseX);
  const rotateTarget = useMotionValue(0);
  const rotate = useSpring(rotateTarget, { stiffness: 100, damping: 30 });

  function handleMouseMove(e) {
    mouseX.set(e.clientX);
    rotateTarget.set(Math.max(-1.5, Math.min(1.5, velocityX.get() / 11)));
  }

  function handleMouseLeave() {
    rotateTarget.set(0);
    mouseX.set(0);
  }

  const hasSize = image.width && image.height;

  return (
    <motion.div
      whileHover={{
        scale: 1.03,
        translateY: -2,
        boxShadow: "0px 5px 5px rgba(0,0,0,0.1)",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: loaded ? 1 : 0 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="w-full block will-change-transform transform-gpu cursor-pointer"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotate }}
    >
      {/*
        The -grid file is already an 800px WebP, so it is served straight from R2
        (unoptimized) instead of going through Vercel Image Optimization.
        next/image still gives us lazy loading and width/height for no layout shift.
      */}
      <Image
        src={gridUrl(image.key)}
        alt={`Image ${index + 1}`}
        width={hasSize ? image.width : FALLBACK_W}
        height={hasSize ? image.height : FALLBACK_H}
        sizes={sizes}
        unoptimized
        loading="lazy"
        decoding="async"
        draggable={false}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className="w-full h-auto block"
      />
    </motion.div>
  );
}
