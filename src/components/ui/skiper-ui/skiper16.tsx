"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import React, { useRef } from "react";
import { projects } from "@/data/site";

const StickyCard_001 = ({
  i,
  title,
  description,
  src,
  tag,
  progress,
  range,
  targetScale,
}: {
  i: number;
  title: string;
  description: string;
  src: string;
  tag: string;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}) => {
  const container = useRef<HTMLDivElement>(null);

  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="relative md:sticky md:top-0 flex md:min-h-[100dvh] w-full items-center justify-center px-4 sm:px-6 lg:px-8 py-4 md:py-0"
    >
      <motion.div
        style={{
          scale,
          top: `calc(4vh + ${i * 22}px)`,
        }}
        className="relative w-full max-w-6xl origin-top rounded-[2rem] bg-foreground/[0.03] dark:bg-white/[0.035] p-1.5 sm:p-2 ring-1 ring-border/45 max-md:!transform-none max-md:!top-0"
      >
        <div className="relative flex min-h-[540px] md:min-h-[460px] md:h-[58vh] md:max-h-[640px] w-full flex-col overflow-hidden rounded-[calc(2rem-0.375rem)] sm:rounded-[calc(2rem-0.5rem)] border border-border/85 bg-surface shadow-[inset_0_1px_1px_rgba(255,255,255,0.65)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] md:flex-row">
          <div className="relative flex flex-1 flex-col justify-between p-6 sm:p-8 md:p-12 lg:p-14 z-10 bg-surface">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-5 md:mb-6 rounded-full bg-primary/10 text-primary text-[10px] font-medium uppercase tracking-[0.2em]">
                {tag}
              </div>
              <h3 className="font-sans text-2xl sm:text-3xl font-medium tracking-tight text-text-main mb-3 md:mb-4">
                {title}
              </h3>
              <p className="text-sm sm:text-base md:text-lg text-text-muted max-w-md leading-relaxed text-pretty">
                {description}
              </p>
            </div>
            <div className="flex items-center gap-3 pt-4 md:pt-6 border-t border-border/60 text-xs text-text-muted font-sans tabular-nums mt-6 md:mt-0">
              <span>0{i + 1}</span>
              <span className="h-px w-8 bg-border" />
              <span>0{projects.length}</span>
            </div>
          </div>

          <div className="relative flex-[1.55] min-h-[300px] md:h-full w-full overflow-hidden bg-surface-hi/30 flex items-center justify-center">
            <Image
              src={src}
              alt={title}
              fill
              sizes="(max-width: 640px) 300px, (max-width: 768px) 420px, (max-width: 1024px) 50vw, 580px"
              className="object-contain p-3 sm:p-5 md:p-7 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-surface/70 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Skiper16 = () => {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={container}
      className="relative flex w-full flex-col items-center justify-center py-24 md:py-32"
    >
      <div className="mb-10 md:mb-14 text-center max-w-2xl px-4">
        <div className="inline-flex items-center px-3 py-1 mb-4 rounded-full bg-primary/10 text-primary text-[10px] font-medium uppercase tracking-[0.2em]">
          App Showcase
        </div>
        <h2 className="font-heading text-4xl md:text-5xl font-normal tracking-normal text-text-main">
          Designed for quiet clarity.
        </h2>
      </div>

      <div className="w-full flex flex-col gap-6 md:gap-0">
        {projects.map((project, i) => {
          const targetScale = Math.max(
            0.85,
            1 - (projects.length - i - 1) * 0.04,
          );
          return (
            <StickyCard_001
              key={`p_${i}`}
              i={i}
              {...project}
              progress={scrollYProgress}
              range={[i * (0.8 / projects.length), 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </div>
  );
};

export { Skiper16, StickyCard_001 };

/**
 * Skiper 16 StickyCard_001 - React + Framer Motion
 * Author: @gurvinder-singh02
 * Website: https://gxuri.me | https://skiper-ui.com/v1/skiper16
 */
