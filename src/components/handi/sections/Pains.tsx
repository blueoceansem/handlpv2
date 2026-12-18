import {
  ArrowRight,
  CalendarClock,
  CalendarX2,
  FileClock,
  ListTodo,
  MessageSquareWarning,
  Scale,
  Target,
  TrendingDown,
  type LucideIcon,
} from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

import { cn } from "@/lib/utils";
import { CtaButton, Reveal } from "../ui";

const PAINS: { icon: LucideIcon; cause: string; effect: string }[] = [
  {
    icon: MessageSquareWarning,
    cause: "Lead sem resposta ou demora no 1º contato",
    effect: "queda de conversão e oportunidade perdida.",
  },
  {
    icon: FileClock,
    cause: "Orçamento parado e follow-up atrasado",
    effect: "receita que esfria no funil.",
  },
  {
    icon: CalendarClock,
    cause: "Retorno vencido ou paciente sem novo agendamento",
    effect: "queda de recorrência e receita futura em risco.",
  },
  {
    icon: CalendarX2,
    cause: "Faltas, cancelamentos e buracos na agenda",
    effect: "capacidade ociosa que não vira faturamento.",
  },
  {
    icon: ListTodo,
    cause: "Ações sem responsável, sem prazo ou atrasadas",
    effect: "prioridades que não saem do papel.",
  },
  {
    icon: Scale,
    cause: "Conversão e atendimento desiguais entre atendentes ou unidades",
    effect: "gargalos invisíveis na operação.",
  },
  {
    icon: TrendingDown,
    cause: "Queda de ticket médio ou dependência de poucos canais e profissionais",
    effect: "risco comercial e crescimento frágil.",
  },
  {
    icon: Target,
    cause: "Meta saindo da trajetória e dados soltos entre sistemas",
    effect: "problemas descobertos tarde demais, só no fim do mês.",
  },
];

function PainRow({ pain, index }: { pain: (typeof PAINS)[number]; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const active = useInView(ref, { margin: "-38% 0px -38% 0px" });
  const lit = active || reduce === true;

  return (
    <motion.li
      ref={ref}
      initial={reduce ? false : { opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative grid grid-cols-[auto_minmax(0,1fr)] gap-4 max-sm:grid-cols-1 max-sm:justify-items-center rounded-[6px] border p-4 transition-all duration-500 sm:gap-5 sm:p-5",
        lit
          ? "border-primary/50 bg-ink-soft shadow-soft"
          : "border-ink-line bg-ink-soft/40 hover:border-primary/40",
      )}
    >
      <span
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-2xl transition-colors duration-500 sm:size-12",
          lit ? "bg-brand text-primary-foreground" : "bg-ink-foreground/8 text-ink-muted",
        )}
      >
        <pain.icon className={cn("size-5", lit && "animate-icon-wiggle")} />
      </span>
      <div className="min-w-0">
        <span className="text-[0.65rem] font-semibold tracking-widest text-ink-muted tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
        <p className="text-base leading-snug font-medium text-ink-foreground sm:text-lg">
          {pain.cause}
        </p>
        <p
          className={cn(
            "mt-2 flex items-start gap-2 max-sm:justify-center text-sm leading-snug transition-colors duration-500 sm:text-base",
            lit ? "text-primary" : "text-ink-muted",
          )}
        >
          <ArrowRight
            aria-hidden="true"
            className={cn("mt-0.5 size-4 shrink-0", lit && "animate-icon-nudge")}
          />
          <span className="min-w-0">{pain.effect}</span>
        </p>
      </div>
    </motion.li>
  );
}

export function Pains() {
  return (
    <section className="px-3 sm:px-6">
      <div className="relative mx-auto max-w-7xl rounded-md bg-ink text-ink-foreground">
        {/* Os enfeites ficam num invólucro próprio com recorte: assim o título da
            coluna esquerda consegue ficar preso durante a rolagem. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-md"
        >
          <div className="absolute -top-48 -right-48 size-[40rem] rounded-full bg-rings mask-fade-radial opacity-60" />
          <div className="absolute -bottom-40 -left-40 size-[30rem] rounded-full bg-primary/10 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-10 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <h2 className="max-sm:mx-auto max-sm:max-w-[28ch] max-sm:text-center text-3xl leading-[1.15] font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.6rem]">
                Sua clínica <span className="text-primary">perde performance todos os dias</span>{" "}
                onde você não consegue acompanhar ao mesmo tempo
              </h2>
            </Reveal>
            <Reveal delay={0.15} className="mt-8 hidden lg:block">
              <CtaButton variant="brand">Descubra onde agir</CtaButton>
            </Reveal>
          </div>

          <ul className="grid gap-3 sm:gap-4">
            {PAINS.map((pain, i) => (
              <PainRow key={pain.cause} pain={pain} index={i} />
            ))}
          </ul>

          <Reveal className="lg:hidden">
            <CtaButton variant="brand">Descubra onde agir</CtaButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
