"use client";

import Link from "next/link";
import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { motion, useScroll } from "framer-motion";
import Navbar from "./Navbar";
import AnimatedLetters from "./animations/AnimatedLetters";

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [paddingTop, setPaddingTop] = useState(80);
  const { scrollY } = useScroll();
  const prevScrollY = useRef(0); // Track previous scroll position
  const [menuOpen, setMenuOpen] = useState(false);
  const menuOpenRef = useRef(false);
  // Keep the ref in sync for the scroll listener. A layout effect runs before
  // the browser paints, so it is already up to date when the menu's height
  // change shifts the scroll position.
  useLayoutEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);
  const menuBaseline = useRef(null);

  // Record where the page settles after the menu's 0.5s open animation.
  useEffect(() => {
    menuBaseline.current = null;
    if (!menuOpen) return;
    const t = setTimeout(() => {
      menuBaseline.current = window.scrollY;
    }, 600);
    return () => clearTimeout(t);
  }, [menuOpen]);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      if (menuOpenRef.current) {
        // Opening the mobile menu makes this sticky header taller, and the
        // browser shifts the scroll position to compensate. That shift looked
        // like "scrolling down" and hid the whole header. Keep it visible
        // while the menu is open.
        setHidden(false);
        // Once the open animation has settled, a real scroll down past the
        // settled position closes the menu (backup for the gesture listeners
        // below, e.g. iOS momentum scrolling).
        if (
          menuBaseline.current !== null &&
          latest > menuBaseline.current + 10
        ) {
          setMenuOpen(false);
        }
      } else if (latest <= 0) {
        // Always visible at top
        setHidden(false);
      } else if (latest > prevScrollY.current) {
        // Scrolling down
        setHidden(true);
      } else {
        // Scrolling up
        setHidden(false);
      }
      prevScrollY.current = latest;
    });
  }, [scrollY]);

  // While the mobile menu is open, a scroll-down gesture closes it.
  // We listen to the gesture itself (finger drag / wheel) rather than the
  // scroll position, because opening the menu shifts the scroll position on
  // its own and that must not close it again.
  useEffect(() => {
    if (!menuOpen) return;
    let startY = null;
    const close = () => setMenuOpen(false);
    const onTouchStart = (e) => {
      startY = e.touches[0].clientY;
    };
    const onTouchMove = (e) => {
      if (startY !== null && startY - e.touches[0].clientY > 10) close();
    };
    const onWheel = (e) => {
      if (e.deltaY > 0) close();
    };
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("wheel", onWheel);
    };
  }, [menuOpen]);

  return (
    <motion.header
      // Slide up out of view when hidden, slide back down when shown.
      initial={{ y: 0 }}
      animate={{ y: hidden ? "-100%" : 0 }}
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        pointerEvents: hidden ? "none" : "auto",
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="pt-10 sm:pt-15 pb-0 sm:pb-10 flex flex-col gap-3 bg-white left-0 w-full z-50 shadow-sm"
    >
      <div className="flex flex-col gap-1 sm:flex-wrap px-0 items-center sm:flex-row sm:items-end sm:px-20">
        <Link href="/latestworks">
          <motion.h1
            whileTap={{ scale: 0.95 }}
            className="text-6xl sm:text-6xl md:text-7xl font-bold uppercase text-left text-black"
          >
            <AnimatedLetters
              text="Andrew Jiang"
              hoverY={-6}
              className="ease-in-out"
            />
          </motion.h1>
        </Link>
        <div className="mt-4 mb-6 w-full flex flex-col items-stretch sm:ml-auto sm:w-auto sm:items-end sm:mb-0">
          <Navbar open={menuOpen} setOpen={setMenuOpen} />
        </div>
      </div>
    </motion.header>
  );
}
