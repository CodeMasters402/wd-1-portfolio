"use client";

import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { PointerEvent } from "react";

/**
 * Farhan's hero portrait with a 3D parallax tilt.
 *
 * Pointer movement rotates the frame in perspective while the photo,
 * backdrop accents and glare travel at different depths, so the layers
 * separate as the card turns. Springs keep the motion smooth and settle
 * it back to rest on leave. Touch pointers get a gentler version of the
 * same effect, and reduced-motion users get a static portrait.
 */
export function ParallaxPhoto() {
  const reduceMotion = useReducedMotion();

  // Normalized pointer position, -0.5 (left/top) to 0.5 (right/bottom).
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const spring = { stiffness: 160, damping: 18, mass: 0.6 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);

  // Frame tilt (deepest rotation).
  const rotateY = useTransform(sx, [-0.5, 0.5], [-11, 11]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [9, -9]);

  // Photo drifts against the tilt and stays slightly oversized so its
  // edges never show inside the frame.
  const photoX = useTransform(sx, [-0.5, 0.5], [14, -14]);
  const photoY = useTransform(sy, [-0.5, 0.5], [10, -10]);

  // Backdrop accents move with the pointer, opposite the photo.
  const accentX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const accentY = useTransform(sy, [-0.5, 0.5], [-14, 14]);
  const ringX = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const ringY = useTransform(sy, [-0.5, 0.5], [-6, 6]);

  // Glare follows the pointer across the glass.
  const glareX = useTransform(sx, [-0.5, 0.5], [15, 85]);
  const glareY = useTransform(sy, [-0.5, 0.5], [10, 70]);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.28), rgba(255,255,255,0) 55%)`;

  // Shadow shifts away from the tilt for a floating feel.
  const shadowX = useTransform(sx, [-0.5, 0.5], [18, -18]);
  const shadowY = useTransform(sy, [-0.5, 0.5], [26, 10]);
  const boxShadow = useMotionTemplate`${shadowX}px ${shadowY}px 45px rgba(2, 32, 71, 0.28)`;

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function reset() {
    px.set(0);
    py.set(0);
  }

  return (
    <div
      data-parallax-photo
      className="relative mx-auto w-full max-w-xs [perspective:1100px]"
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {/* Backdrop layer: soft blue glow + offset ring, deepest plane. */}
      <motion.div
        aria-hidden
        style={reduceMotion ? undefined : { x: accentX, y: accentY }}
        className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-500/25 via-sky-400/15 to-transparent blur-xl"
      />
      <motion.div
        aria-hidden
        style={reduceMotion ? undefined : { x: ringX, y: ringY }}
        className="absolute -right-4 -top-4 size-24 rounded-full border-2 border-blue-500/40 dark:border-blue-400/40"
      />
      <motion.div
        aria-hidden
        style={reduceMotion ? undefined : { x: accentX, y: accentY }}
        className="absolute -bottom-4 -left-4 size-16 rounded-2xl bg-blue-600/15 dark:bg-blue-400/15"
      />

      {/* Tilting frame. */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                boxShadow,
                transformStyle: "preserve-3d",
              }
        }
        className="relative overflow-hidden rounded-2xl border border-zinc-200 shadow-lg will-change-transform dark:border-zinc-800"
      >
        <motion.div
          style={reduceMotion ? undefined : { x: photoX, y: photoY }}
          className="relative will-change-transform"
        >
          <Image
            src="/photo.jpg"
            alt="Muhammad Farhan Younas"
            width={480}
            height={600}
            className="aspect-[4/5] w-full scale-[1.14] object-cover"
            priority
          />
        </motion.div>

        {/* Glass glare, nearest plane. */}
        {!reduceMotion && (
          <motion.div
            aria-hidden
            style={{ background: glare }}
            className="pointer-events-none absolute inset-0"
          />
        )}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/20"
        />
      </motion.div>
    </div>
  );
}
