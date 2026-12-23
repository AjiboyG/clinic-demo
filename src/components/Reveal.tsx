import type { ReactNode } from "react";
import { motion } from "motion/react";
import { EASE, NARRATIVE } from "../motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      data-reveal
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: NARRATIVE, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
