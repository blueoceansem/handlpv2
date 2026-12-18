import { ArrowRight } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";

import { Logo } from "../Logo";
import { useLeadDialog } from "../lead-dialog";

export function Header() {
  const { open } = useLeadDialog();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-brand"
      />
      <header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-6">
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 max-sm:flex max-sm:justify-center max-sm:px-3 rounded-2xl border border-border bg-background/85 py-2 pr-2 pl-5 shadow-card backdrop-blur-xl sm:pl-7"
        >
          <a href="#topo" aria-label="Handi" className="inline-flex min-w-0 items-center">
            <Logo className="h-5 sm:h-6" />
          </a>
          <button
            type="button"
            onClick={open}
            className="group inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-foreground whitespace-nowrap py-1.5 pr-1.5 pl-4 text-xs font-semibold text-background transition-transform hover:-translate-y-0.5 sm:text-sm"
          >
            Agende sua demo
            <span className="grid size-7 place-items-center rounded-full bg-primary text-primary-foreground sm:size-8">
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </button>
        </motion.div>
      </header>
    </>
  );
}
