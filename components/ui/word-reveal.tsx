'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface WordRevealProps {
  text: string;
  className?: string;
}

export function WordReveal({ text, className = '' }: WordRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const words = text.split(' ');

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'end 0.6'],
  });

  return (
    <div ref={ref} className={`flex flex-wrap gap-x-3 ${className}`}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end   = (i + 1) / words.length;

        return (
          <AnimatedWord
            key={i}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </div>
  );
}

function AnimatedWord({
  word,
  progress,
  range,
}: {
  word:     string;
  progress: any;
  range:    [number, number];
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const color   = useTransform(
    progress, range,
    ['#9ca3af', '#000000']  // gray → black
  );

  return (
    <motion.span style={{ opacity, color }} className="text-4xl font-black tracking-tighter">
      {word}
    </motion.span>
  );
}
