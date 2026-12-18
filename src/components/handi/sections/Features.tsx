import {
  CalendarCheck,
  CalendarDays,
  LineChart,
  Radar,
  RotateCcw,
  Send,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Fragment } from "react";

import { CtaButton, Reveal, TiltCard } from "../ui";

const FEATURES: { icon: LucideIcon; anim: string; title: string; text: string }[] = [
  {
    icon: CalendarCheck,
    anim: "animate-icon-pulse",
    title: "Mais pacientes agendados",
    text: "identifica quem demonstrou interesse e ainda não marcou, direcionando sua equipe para o contato.",
  },
  {
    icon: RotateCcw,
    anim: "animate-icon-wiggle",
    title: "Pacientes de volta",
    text: "detecta quem já deveria ter retornado e coloca esses pacientes de volta no fluxo de relacionamento.",
  },
  {
    icon: Send,
    anim: "animate-icon-nudge",
    title: "Orçamentos em movimento",
    text: "encontra propostas paradas e organiza o follow-up com prioridade, responsável e prazo.",
  },
  {
    icon: CalendarDays,
    anim: "animate-icon-pulse",
    title: "Agenda cheia e menos faltas",
    text: "aponta horários ociosos para preencher e dispara ações preventivas quando as faltas saem do padrão.",
  },
  {
    icon: LineChart,
    anim: "animate-icon-wiggle",
    title: "Previsibilidade de metas e vendas",
    text: "acompanha pipeline, conversão e trajetória das metas ao longo do mês para corrigir a rota antes que seja tarde.",
  },
  {
    icon: Radar,
    anim: "animate-icon-spin",
    title: "Mais controle operacional",
    text: "monitora continuamente os sinais da clínica e destaca gargalos e desvios que exigem atenção.",
  },
  {
    icon: Zap,
    anim: "animate-icon-pulse",
    title: "Respostas em tempo real",
    text: "interpreta os dados da operação e responde perguntas sobre vendas, agenda, profissionais e unidades na hora.",
  },
  {
    icon: Users,
    anim: "animate-icon-wiggle",
    title: "Equipe mais eficiente",
    text: "transforma prioridades em tarefas claras com responsável, eliminando o tempo gasto cruzando dados.",
  },
];

const VERBS = ["monitora", "identifica", "interpreta", "prioriza"];

export function Features() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dots opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-background via-transparent to-background"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="max-sm:mx-auto max-sm:max-w-[28ch] max-sm:text-center text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            O que a Handi faz <span className="text-brand">na sua clínica</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={0.06 * (i % 4)} className="h-full">
              <TiltCard className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[6px] border border-border bg-card p-6 shadow-card transition-colors duration-300 hover:border-primary/60">
                  <span
                    aria-hidden="true"
                    className="absolute -top-16 -right-16 size-40 rounded-full bg-primary-soft opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative flex items-center justify-between max-sm:flex-col max-sm:gap-2">
                    <span className="grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary-deep transition-colors duration-300 group-hover:bg-brand group-hover:text-primary-foreground">
                      <f.icon className={`size-5.5 ${f.anim}`} />
                    </span>
                    <span className="text-xs font-semibold tracking-widest text-muted-foreground/70 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="relative mt-5 text-lg leading-snug font-semibold tracking-tight">
                    {f.title}:
                  </h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                    {f.text}
                  </p>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 sm:mt-14">
          <div className="relative overflow-hidden rounded-md bg-brand px-6 py-10 text-primary-foreground shadow-soft sm:px-12 sm:py-14">
            <div
              aria-hidden="true"
              style={{ ["--rings-color" as string]: "var(--background)", ["--rings-x" as string]: "100%", ["--rings-y" as string]: "0%" }}
              className="pointer-events-none absolute inset-0 bg-rings opacity-70"
            />
            <div className="relative grid items-center gap-8 xl:grid-cols-[minmax(0,1fr)_auto]">
              <p className="text-xl leading-[1.85] font-semibold tracking-tight sm:text-3xl sm:leading-[1.85]">
                A Handi não espera você procurar o problema: ela{" "}
                {VERBS.map((verb, i) => (
                  <Fragment key={verb}>
                    <span className="inline-block whitespace-nowrap">
                      <motion.span
                        initial={reduce ? false : { backgroundSize: "0% 100%" }}
                        whileInView={{ backgroundSize: "100% 100%" }}
                        viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                        transition={{ duration: 0.5, delay: 0.3 + i * 0.28, ease: "easeOut" }}
                        className="inline-block rounded-md bg-linear-to-r from-foreground to-foreground bg-no-repeat px-2 py-1 leading-tight text-background"
                      >
                        {verb}
                      </motion.span>
                      {i < VERBS.length - 1 ? "," : null}
                    </span>{i < VERBS.length - 1 ? " " : "\u00a0\u00a0\n"}
                  </Fragment>
                ))}
                e coloca sua equipe em ação.
              </p>
              <div className="justify-self-start max-sm:justify-self-center">
                <CtaButton>Conheça a Handi</CtaButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
