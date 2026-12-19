"use client";

import Link from "next/link";
import { motion, useMotionValue, useVelocity, useSpring } from "framer-motion";

export default function Button({
  text,
  to,
  variant = "primary",
  className = "",
  external = false,
  styles = {}, // allow passing in custom styles
}) {
  const defaultStyles = {
    primary: "text-[#545454] lowercase hover:text-white hover:bg-neutral-900 ",
    active:
      "text-[#000000] font-medium lowercase hover:text-white hover:bg-neutral-900",
    secondary:
      "border border-white/70 font-medium text-white/70 hover:bg-white hover:text-black hover:shadow-[0_0_5px_#fff] text-lg px-4 py-1 text-center",
    action:
      "text-white bg-neutral-900 lowercase px-5 border border-transparent hover:border-black/70 hover:border-solid hover:bg-white hover:text-black/70",
  };

  const mergedStyles = { ...defaultStyles, ...styles };

  // Buttons without a destination (e.g. the mobile "GRADUATION +" toggle)
  // render a span, since next/link requires an href.
  const Component = !to ? "span" : external ? "a" : Link;
  const props = !to
    ? {}
    : external
      ? { href: to, target: "_blank", rel: "noopener noreferrer" }
      : { href: to };

  const mouseX = useMotionValue(0);
  const velocityX = useVelocity(mouseX);
  const rotateTarget = useMotionValue(0);
  const rotate = useSpring(rotateTarget, { stiffness: 100, damping: 30 });

  function handleMouseMove(e) {
    mouseX.set(e.clientX);
    rotateTarget.set(Math.max(-4, Math.min(4, velocityX.get() / 11)));
  }

  function handleMouseLeave() {
    rotateTarget.set(0);
    mouseX.set(0);
  }

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -3 }}
      className="w-full cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotate }}
    >
      <Component
        className={`${className} ${mergedStyles[variant]} w-full block transition duration-300 ease-in-out`}
        {...props}
      >
        {text}
      </Component>
    </motion.div>
  );
}
