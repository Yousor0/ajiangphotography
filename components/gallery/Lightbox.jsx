"use client";

import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faX,
  faAngleRight,
  faAngleLeft,
} from "@fortawesome/free-solid-svg-icons";
import AnimatedLetters from "../animations/AnimatedLetters";
import { fullUrl } from "@/lib/imageUrls";
import { motion } from "framer-motion";
import { createPortal } from "react-dom";

function Lightbox({ images, initialIndex, onClose }) {
  const [index, setIndex] = useState(initialIndex);
  const url = fullUrl(images[index].key);
  const hasPrev = index > 0;
  const hasNext = index < images.length - 1;

  // Preload only the neighbouring full-size images so prev/next feel instant.
  useEffect(() => {
    [index - 1, index + 1].forEach((i) => {
      if (i < 0 || i >= images.length) return;
      const img = new window.Image();
      img.decoding = "async";
      img.src = fullUrl(images[i].key);
    });
  }, [index, images]);

  // Swipe left/right anywhere in the lightbox to go next/previous
  // (touch-screen laptops and tablets).
  const touchStart = useRef(null);
  const onTouchStart = (e) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e) => {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    touchStart.current = null;
    // Mostly-horizontal swipe of at least 50px.
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0) next();
    else prev();
  };

  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(images.length - 1, i + 1));

  useEffect(() => {
    document.body.style.overflow = "hidden";
    // Stop a sideways swipe from triggering the browser's back/forward gesture.
    document.documentElement.style.overscrollBehaviorX = "none";
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overscrollBehaviorX = "";
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
      else if (e.key === "ArrowRight")
        setIndex((i) => Math.min(images.length - 1, i + 1));
      else if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [images.length, onClose]);

  // Rendered into <body> so it sits above the sticky site header. Inside the
  // gallery it was trapped in the page's stacking context, so the header
  // (and the open mobile menu) showed on top of it and took taps.
  return createPortal(
    <motion.div
      className="fixed inset-0 bg-white z-200 grid  gap-4 pb-5  pt-10 sm:pt-9 touch-pan-y"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Header */}
      <div className="flex flex-col  items-center px-0 sm:flex-row sm:items-end sm:px-20 w-screen">
        <h1 className="text-6xl sm:text-6xl md:text-7xl font-bold uppercase text-left text-black">
          <AnimatedLetters
            text="Andrew Jiang"
            hoverY={-6}
            className="ease-in-out"
          />
        </h1>
        <motion.span
          className="flex cursor-pointer text-[#545454] items-center lowercase hover:text-white px-4 hover:bg-neutral-900 sm:ml-auto mt-5 sm:mt-0"
          whileHover={{ scale: 1.05, y: -3 }}
          onClick={onClose}
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <FontAwesomeIcon icon={faX} className="pr-1" />
          <span>close</span>
        </motion.span>
      </div>

      {/* Image  */}
      <motion.img
        src={url}
        decoding="async"
        draggable={false}
        alt="Enlarged view"
        className="max-h-[70vh] max-w-[90vw] sm:max-w-[75vw] object-contain mx-auto "
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      />

      {/* Prev / Next */}
      <motion.div
        className="flex items-center justify-center gap-5 px-10 sm:px-20"
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <motion.span
          className={`flex items-center lowercase pl-2 pr-4  ${hasPrev ? "cursor-pointer text-[#545454] hover:text-white hover:bg-neutral-900" : "text-neutral-300 cursor-default"}`}
          whileHover={hasPrev ? { scale: 1.05, y: -3 } : {}}
          onClick={prev}
        >
          <FontAwesomeIcon icon={faAngleLeft} /> prev
        </motion.span>
        <motion.span
          className={`flex items-center lowercase pr-2 pl-4  justify-end ${hasNext ? "cursor-pointer text-[#545454] hover:text-white hover:bg-neutral-900" : "text-neutral-300 cursor-default"}`}
          whileHover={hasNext ? { scale: 1.05, y: -3 } : {}}
          onClick={next}
        >
          next <FontAwesomeIcon icon={faAngleRight} />
        </motion.span>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

export default Lightbox;
