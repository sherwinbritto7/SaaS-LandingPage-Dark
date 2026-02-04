"use client";

import helixImage from "@/assets/images/helix2.png";
import emojiStar from "@/assets/images/emojistar.png";
import Image from "next/image";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

export const CallToAction = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const translateY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  return (
    <div
      className="bg-black text-white py-[72px] sm:py-24 text-center"
      ref={containerRef}
    >
      <div className="container max-w-xl relative">
        <motion.div style={{ translateY }} drag dragSnapToOrigin>
          <Image
            src={helixImage}
            alt="Helix Image"
            className="absolute top-6 left-[calc(100%+36px)]"
            draggable="false"
          />
        </motion.div>
        <motion.div style={{ translateY }} drag dragSnapToOrigin>
          <Image
            src={emojiStar}
            alt="Emojistar Image"
            className="absolute -top-[120px] right-[calc(100%+24px)]"
            draggable="false"
          />
        </motion.div>
        <h2 className=" font-bold text-5xl sm:text-6xl tracking-tighter">
          Get Instant Access
        </h2>
        <p className="text-xl text-white/70 mt-5">
          Start tracking your progress, stay motivated, and celebrate every
          accomplishment with ease.
        </p>
        <form className="mt-10 flex flex-col gap-2.5 max-w-sm mx-auto sm:flex-row">
          <input
            type="email"
            placeholder="your@email.com"
            className="h-12 bg-white/20 rounded-lg px-5 font-medium placeholder:text-[#9CA3AF] sm:flex-1"
          />
          <button className="bg-white text-black h-12 rounded-lg font-bold px-5">
            Get access
          </button>
        </form>
      </div>
    </div>
  );
};
