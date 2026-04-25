"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function MotionCard({ className, delay = 0, children }: { className?: string; delay?: number; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4 }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
