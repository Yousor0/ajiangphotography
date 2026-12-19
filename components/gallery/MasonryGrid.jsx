"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import GridImage from "./GridImage";
import Lightbox from "./Lightbox";

// Column counts by viewport width, same breakpoints as the Vite site (640, 768, 1280, 1536).
const LAYOUTS = {
  default: [1, 2, 3, 4, 5],
  groups: [1, 2, 2, 3, 4],
};
const BREAKPOINTS = [640, 768, 1280, 1536];

function columnsFor(width, counts) {
  let i = 0;
  while (i < BREAKPOINTS.length && width >= BREAKPOINTS[i]) i++;
  return counts[i];
}

// Rough column width for the browser to pick image sizes before layout.
function sizesFor(counts) {
  const [xs, sm, md, xl, xxl] = counts;
  return [
    `(min-width: 1536px) ${Math.ceil(100 / xxl)}vw`,
    `(min-width: 1280px) ${Math.ceil(100 / xl)}vw`,
    `(min-width: 768px) ${Math.ceil(100 / md)}vw`,
    `(min-width: 640px) ${Math.ceil(100 / sm)}vw`,
    `${Math.ceil(100 / xs)}vw`,
  ].join(", ");
}

function useColumnCount(ref, counts) {
  const [columns, setColumns] = useState(null);

  useEffect(() => {
    const update = () => setColumns(columnsFor(window.innerWidth, counts));
    update();
    // Observe the grid container rather than listening to window resize.
    const observer = new ResizeObserver(update);
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, counts]);

  return columns;
}

export default function MasonryGrid({ images, layout = "default" }) {
  const counts = LAYOUTS[layout] ?? LAYOUTS.default;
  const containerRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  // Until mounted, render a single column (server has no viewport width).
  const numColumns = useColumnCount(containerRef, counts) ?? 1;

  const columns = Array.from({ length: numColumns }, () => []);
  images.forEach((image, i) => columns[i % numColumns].push({ image, i }));
  const sizes = sizesFor(counts);

  return (
    <>
      <div
        ref={containerRef}
        className="flex gap-2 px-5 sm:px-20 pt-5"
        aria-label="Photo gallery"
      >
        {columns.map((col, colIndex) => (
          <div key={colIndex} className="flex-1 flex flex-col gap-2 min-w-0">
            {col.map(({ image, i }, index) => (
              <GridImage
                key={image.key}
                image={image}
                index={index}
                sizes={sizes}
                onClick={() => setSelectedIndex(i)}
              />
            ))}
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <Lightbox
            images={images}
            initialIndex={selectedIndex}
            onClose={() => setSelectedIndex(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
