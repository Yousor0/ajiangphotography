"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import GridImage from "./GridImage";
import Lightbox from "./Lightbox";
import { justifyRows } from "@/lib/justify";

// Density by container width, same breakpoints as before (640, 768, 1280, 1536).
// The number is roughly how many portrait photos sit side by side in a row.
const DENSITY = {
  default: [1, 2, 3, 4, 5],
  groups: [1, 2, 2, 3, 4],
};
const BREAKPOINTS = [640, 768, 1280, 1536];
const GAP = 8; // matches gap-2

// Breakpoints are viewport widths; the container is 40px (mobile) or 160px narrower.
function densityFor(viewportWidth, counts) {
  let i = 0;
  while (i < BREAKPOINTS.length && viewportWidth >= BREAKPOINTS[i]) i++;
  return counts[i];
}

// Fallback aspect ratio when the manifest has no dimensions (3:2 landscape).
const aspectOf = (img) =>
  img.width && img.height ? img.width / img.height : 1.5;

function useContainerWidth(ref) {
  const [width, setWidth] = useState(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      // Round to whole pixels so sub-pixel jitter doesn't re-run the layout.
      setWidth(Math.floor(entry.contentRect.width));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return width;
}

export default function MasonryGrid({ images, layout = "default" }) {
  const counts = DENSITY[layout] ?? DENSITY.default;
  const containerRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const width = useContainerWidth(containerRef);

  const aspects = useMemo(() => images.map(aspectOf), [images]);

  const rows = useMemo(() => {
    if (!width) return null;
    const perRow = densityFor(window.innerWidth, counts);
    // A 2:3 portrait at one "column" width sets the target row height.
    const colWidth = (width - GAP * (perRow - 1)) / perRow;
    const target = colWidth * 1.5;
    return justifyRows(aspects, width, target, GAP);
  }, [width, aspects, counts]);

  // No lightbox on mobile (below Tailwind's sm breakpoint, 640px):
  // tapping a photo does nothing there.
  const open = (i) => {
    if (window.matchMedia("(max-width: 639px)").matches) return;
    setSelectedIndex(i);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={containerRef}
        className="px-5 sm:px-20 pt-5"
        aria-label="Photo gallery"
      >
        {rows ? (
          <div className="flex flex-col gap-2">
            {rows.map((row) => {
              const slice = images.slice(row.start, row.end);
              const rowAspect = aspects
                .slice(row.start, row.end)
                .reduce((a, b) => a + b, 0);
              return (
                <div
                  key={row.start}
                  className="flex items-start gap-2 mx-auto w-full"
                  style={
                    row.capped
                      ? {
                          maxWidth:
                            row.height * rowAspect + GAP * (slice.length - 1),
                        }
                      : undefined
                  }
                >
                  {slice.map((image, k) => {
                    const i = row.start + k;
                    const aspect = aspects[i];
                    return (
                      <GridImage
                        key={image.key}
                        image={image}
                        index={i}
                        aspect={aspect}
                        stagger={k}
                        // Each photo's rendered width, so the browser picks a sensible size.
                        sizes={`${Math.ceil(aspect * row.height)}px`}
                        // flex-grow is scaled up: grow values summing to under 1 would leave the row short.
                        style={{ flex: `${Math.round(aspect * 1000)} 1 0%` }}
                        onOpen={() => open(i)}
                      />
                    );
                  })}
                </div>
              );
            })}
          </div>
        ) : (
          // Before the width is known (server render, first paint): a CSS-only
          // approximation with the same row feel, replaced as soon as we measure.
          <div className="flex flex-wrap items-start gap-2">
            {images.map((image, i) => (
              <GridImage
                key={image.key}
                image={image}
                index={i}
                aspect={aspects[i]}
                stagger={i % 4}
                sizes="33vw"
                style={{
                  flex: `${Math.round(aspects[i] * 1000)} 1 ${Math.round(aspects[i] * 280)}px`,
                }}
                onOpen={() => open(i)}
              />
            ))}
          </div>
        )}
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
    </MotionConfig>
  );
}
