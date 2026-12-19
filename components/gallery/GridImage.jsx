"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValue,
  useVelocity,
  useSpring,
} from "framer-motion";
import { gridUrl } from "@/lib/imageUrls";

// Start fetching a photo when it is this close to the viewport, so it has
// usually finished loading by the time it scrolls into view.
const PRELOAD_MARGIN = "400px 0px";

// "Float up" reveal: each photo rises 200px into place while fading in, with an
// expo ease-out, and photos later in a row start slightly later and settle slower.
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
const RISE_PX = 200;

export default function GridImage({
  image,
  index,
  aspect,
  sizes,
  style,
  stagger = 0,
  onOpen,
}) {
  const frameRef = useRef(null);
  // Mount the <img> only once the frame is near the viewport. Photos further
  // down the page are never requested until the visitor scrolls to them.
  const nearViewport = useInView(frameRef, { once: true, margin: PRELOAD_MARGIN });
  // Separate, tighter check for the reveal so the fade happens on screen.
  const onScreen = useInView(frameRef, { once: true, amount: 0.15 });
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

  function handleKeyDown(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen();
    }
  }

  const visible = loaded && onScreen;

  return (
    <div
      ref={frameRef}
      // The frame holds the photo's exact shape before it loads, so nothing shifts.
      className="relative min-w-0 hover:z-10 focus-within:z-10"
      style={{ aspectRatio: aspect, ...style }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, y: RISE_PX }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: RISE_PX }}
        transition={{
          y: {
            duration: 0.5 + 0.1 * stagger,
            delay: 0.12 * stagger,
            ease: EASE_OUT_EXPO,
          },
          opacity: {
            duration: 0.25 + 0.1 * stagger,
            delay: 0.12 * stagger,
            ease: "linear",
          },
        }}
      >
        <motion.div
          role="button"
          tabIndex={0}
          aria-label={`Open photo ${index + 1}`}
          whileHover={{
            scale: 1.03,
            translateY: -2,
            boxShadow: "0px 5px 5px rgba(0,0,0,0.1)",
          }}
          className="absolute inset-0 bg-neutral-200/70 sm:cursor-pointer will-change-transform transform-gpu outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f1f1f1]"
          onClick={onOpen}
          onKeyDown={handleKeyDown}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ rotate }}
        >
          {nearViewport && (
            /*
              The -grid file is already an 800px WebP, so it is served straight
              from R2 (unoptimized) instead of going through Vercel Image Optimization.
            */
            <Image
              src={gridUrl(image.key)}
              alt=""
              fill
              sizes={sizes}
              unoptimized
              loading="eager"
              decoding="async"
              draggable={false}
              onLoad={() => setLoaded(true)}
              onError={() => setLoaded(true)}
              className="object-cover"
            />
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
