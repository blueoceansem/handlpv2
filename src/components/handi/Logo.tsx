// Handi wordmark, traced from the brand logo files.
import { cn } from "@/lib/utils";

export function Logo({ className, tone = "ink" }: { className?: string; tone?: "ink" | "light" }) {
  return (
    <svg viewBox="240 305 545 158" role="img" aria-label="Handi" className={cn("h-7 w-auto", className)}>
      <path d="m363.18 317.47v139.75h-34.936v-58.005h-51.816v58.005h-34.92v-139.75h34.936v54.57h51.816v-54.57z" className={tone === "ink" ? "fill-foreground" : "fill-ink-foreground"} />
      <path d="m455.07 362.36h32.997v95.103h-32.997v-8.226c-7.9174 7.3045-18.097 11.7-29.202 11.7-25.241 0-45.701-22.684-45.701-50.667s20.46-50.667 45.701-50.667c11.105 0 21.285 4.3976 29.202 11.698zm0 47.91c0-12.043-8.5528-21.807-20.101-21.807-11.549 0-20.91 9.7644-20.91 21.807 0 12.045 9.3611 21.809 20.91 21.809s20.101-9.7665 20.101-21.809z" className={tone === "ink" ? "fill-foreground" : "fill-ink-foreground"} />
      <path d="m605.56 395.42v61.925h-32.994v-49.557c0-15.285-5.2965-20.739-14.777-20.739-13.727 0-16.762 10.865-16.762 18.676v51.618h-32.996v-94.899h32.996v11.573s8.0445-13.605 29.2-13.605c18.834 0 35.332 10.74 35.332 35.009z" className={tone === "ink" ? "fill-foreground" : "fill-ink-foreground"} />
      <path d="m694.86 308h32.996v149.45h-32.996v-8.226c-7.9174 7.3045-18.097 11.7-29.202 11.7-25.241 0-45.701-22.684-45.701-50.667s20.46-50.667 45.701-50.667c11.105 0 21.285 4.3976 29.202 11.698zm0 102.26c0-12.043-8.5528-21.807-20.101-21.807-11.549 0-20.91 9.7644-20.91 21.807 0 12.045 9.3611 21.809 20.91 21.809s20.101-9.7665 20.101-21.809z" className={tone === "ink" ? "fill-foreground" : "fill-ink-foreground"} />
      <path d="m746.02 326.06c0-10.42 8.1854-18.869 18.282-18.869 10.099 0 18.285 8.4496 18.285 18.869 0 10.422-8.1854 18.871-18.285 18.871-10.097-0.00003-18.282-8.4496-18.282-18.871z" className="fill-primary" />
      <path d="m747.71 457.4v-94.899h32.996v94.899z" className={tone === "ink" ? "fill-foreground" : "fill-ink-foreground"} />
    </svg>
  );
}
