import { ArrowRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "motion/react";
import type { PointerEvent, ReactNode } from "react";

import { cn } from "@/lib/utils";
import { useLeadDialog } from "./lead-dialog";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts its children in when they enter the viewport. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  ...rest
}: { children: ReactNode; delay?: number; y?: number } & Omit<HTMLMotionProps<"div">, "children">) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** The brand's demo button with a sliding arrow. Every one opens the demo request popup. */
export function CtaButton({
  children,
  variant = "ink",
  className,
}: {
  children: ReactNode;
  variant?: "ink" | "brand" | "light";
  className?: string;
}) {
  const { open } = useLeadDialog();
  return (
    <button
      type="button"
      onClick={open}
      className={cn(
        "group relative inline-flex max-w-full cursor-pointer items-center gap-2 rounded-xl py-2 pr-2 pl-4 text-left whitespace-nowrap sm:gap-3 sm:pl-6 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary active:translate-y-0 sm:text-base",
        variant === "ink" && "bg-foreground text-background shadow-soft hover:shadow-device",
        variant === "brand" && "bg-brand text-primary-foreground shadow-soft",
        variant === "light" && "bg-background text-foreground shadow-soft",
        className,
      )}
    >
      <span className="min-w-0 py-1.5 leading-snug">{children}</span>
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center overflow-hidden rounded-lg transition-transform duration-300 group-hover:scale-105",
          variant === "ink" && "bg-primary text-primary-foreground",
          variant === "brand" && "bg-foreground text-background",
          variant === "light" && "bg-foreground text-background",
        )}
      >
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </button>
  );
}

/** Small uppercase label used above section headlines. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-soft px-4 py-1.5 text-xs font-semibold tracking-wide text-primary-deep",
        className,
      )}
    >
      <span className="relative grid size-2 place-items-center">
        <span className="absolute size-2 rounded-full bg-primary animate-ring-ping" />
        <span className="size-2 rounded-full bg-primary" />
      </span>
      {children}
    </span>
  );
}

/** A card that tilts in 3D toward the pointer. */
export function TiltCard({
  children,
  className,
  max = 9,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), { stiffness: 180, damping: 18 });

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={cn("preserve-3d", className)}
    >
      {children}
    </motion.div>
  );
}

/** Dark window frame around a product screen. */
export function DeviceFrame({
  src,
  alt,
  className,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-ink-line bg-ink p-1.5 shadow-device sm:rounded-3xl sm:p-2",
        className,
      )}
    >
      <div className="flex items-center gap-1.5 px-2 pt-1 pb-2 sm:px-3 sm:pb-2.5">
        <span className="size-2 rounded-full bg-primary sm:size-2.5" />
        <span className="size-2 rounded-full bg-ink-foreground/25 sm:size-2.5" />
        <span className="size-2 rounded-full bg-ink-foreground/25 sm:size-2.5" />
      </div>
      <img
        src={src}
        alt={alt}
        width={1600}
        height={773}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        className="block w-full rounded-xl sm:rounded-2xl"
      />
    </div>
  );
}
