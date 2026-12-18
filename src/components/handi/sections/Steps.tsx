import { Cable, ListChecks, Search, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

import { CtaButton, Reveal, TiltCard } from "../ui";

const STEPS: { icon: LucideIcon; anim: string; title: string; text: string }[] = [
  {
    icon: Search,
    anim: "animate-icon-wiggle",
    title: "Diagnóstico",
    text: "a Handi entende como a sua clínica funciona e quais metas você quer acompanhar.",
  },
  {
    icon: Cable,
    anim: "animate-icon-pulse",
    title: "Conexão",
    text: "A Handi conecta e estrutura os dados dos sistemas que você já utiliza",
  },
  {
    icon: ListChecks,
    anim: "animate-icon-nudge",
    title: "Uso",
    text: "a equipe começa a trabalhar com as prioridades do dia.",
  },
];

export function Steps() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="max-sm:mx-auto max-sm:max-w-[28ch] max-sm:text-center text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            Comece com o sistema <span className="text-brand">que você já usa</span>
          </h2>
        </Reveal>

        <div ref={ref} className="relative mt-14 sm:mt-20">
          {/* line that draws itself with the scroll: vertical on phones, horizontal on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-7 w-0.5 rounded-full bg-border max-sm:hidden lg:hidden"
          >
            <motion.div
              style={reduce ? {} : { scaleY: p }}
              className="size-full origin-top rounded-full bg-brand"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute top-7 right-[16%] left-[16%] hidden h-0.5 rounded-full bg-border lg:block"
          >
            <motion.div
              style={reduce ? {} : { scaleX: p }}
              className="size-full origin-left rounded-full bg-brand"
            />
          </div>

          <ol className="relative grid gap-8 lg:grid-cols-3 lg:gap-6">
            {STEPS.map((step, i) => (
              <li key={step.title} className="min-w-0">
                <Reveal
                  delay={0.12 * i}
                  className="grid h-full grid-cols-[auto_minmax(0,1fr)] gap-5 max-sm:grid-cols-1 max-sm:justify-items-center lg:grid-cols-1 lg:grid-rows-[auto_1fr] lg:justify-items-center lg:gap-7"
                >
                  <span className="relative grid size-14 shrink-0 place-items-center rounded-full bg-foreground text-lg font-semibold text-background shadow-soft ring-8 ring-background">
                    {i + 1}
                  </span>
                  <TiltCard className="h-full w-full">
                    <div className="h-full rounded-[6px] border border-border bg-card p-6 shadow-card lg:p-7 lg:text-center">
                      <span className="inline-grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary-deep">
                        <step.icon className={`size-5.5 ${step.anim}`} />
                      </span>
                      <h3 className="mt-4 text-xl font-semibold tracking-tight">{step.title}:</h3>
                      <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                        {step.text}
                      </p>
                    </div>
                  </TiltCard>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-12 flex justify-center sm:mt-16">
          <CtaButton>Agende sua demo</CtaButton>
        </Reveal>
      </div>
    </section>
  );
}
