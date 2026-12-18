import { ArrowRight, Maximize2 } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "motion/react";
import { useState, type PointerEvent, type ReactNode } from "react";

import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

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
        "group relative inline-flex max-w-full cursor-pointer items-center gap-2 rounded-full py-2 pr-2 pl-4 text-left whitespace-nowrap sm:gap-3 sm:pl-6 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary active:translate-y-0 sm:text-base",
        variant === "ink" && "bg-foreground text-background shadow-soft hover:shadow-device",
        variant === "brand" && "bg-brand text-primary-foreground shadow-soft",
        variant === "light" && "bg-background text-foreground shadow-soft",
        className,
      )}
    >
      <span className="min-w-0 py-1.5 leading-snug">{children}</span>
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center overflow-hidden rounded-full transition-transform duration-300 group-hover:scale-105",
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
  const [zoomed, setZoomed] = useState(false);

  return (
    <Dialog onOpenChange={(open) => { if (!open) setZoomed(false); }}>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`Ampliar: ${alt}`}
          className={cn(
            "block w-full cursor-zoom-in overflow-hidden rounded-md border border-ink-line bg-ink p-1.5 text-left shadow-device focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:p-2",
            className,
          )}
        >
          <span className="flex items-center gap-1.5 px-2 pt-1 pb-2 sm:px-3 sm:pb-2.5" aria-hidden>
            <span className="size-2 rounded-full bg-primary sm:size-2.5" />
            <span className="size-2 rounded-full bg-ink-foreground/25 sm:size-2.5" />
            <span className="size-2 rounded-full bg-ink-foreground/25 sm:size-2.5" />
            <Maximize2 className="ml-auto size-3.5 text-ink-foreground/80" />
          </span>
          <img
            src={src}
            alt=""
            width={1600}
            height={773}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            decoding="async"
            className="block w-full rounded-sm"
          />
        </button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="flex max-h-[92dvh] w-[calc(100%-1rem)] max-w-[96rem] flex-col gap-3 rounded-md p-3 sm:w-[calc(100%-3rem)] sm:p-5"
      >
        <DialogTitle className="pr-8 text-sm leading-snug max-sm:pl-8 max-sm:text-center sm:text-base">{alt}</DialogTitle>
        <div
          className="min-h-0 flex-1 touch-auto overflow-auto rounded-sm bg-ink"
          tabIndex={0}
          role="region"
          aria-label="Imagem da tela do sistema"
        >
          <img
            src={src}
            alt={alt}
            className={zoomed ? "block h-auto w-[200%] min-w-[52rem] max-w-none" : "mx-auto block max-h-[72dvh] w-full object-contain"}
          />
        </div>
        <button
          type="button"
          aria-pressed={zoomed}
          onClick={() => setZoomed(!zoomed)}
          className="min-h-11 self-start max-sm:self-center rounded-full bg-foreground px-4 text-sm font-semibold text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {zoomed ? "Ajustar à janela" : "Ampliar detalhes"}
        </button>
      </DialogContent>
    </Dialog>
  );
}
