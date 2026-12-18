import { Brain, Eye, Zap } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

import senseShot from "@/assets/handi-sense-ai.webp.asset.json";
import { Brain3D } from "../Brain3D";
import { CtaButton, DeviceFrame, Eyebrow, Reveal } from "../ui";

const PILLS = ["medicina", "odontologia", "fisioterapia", "estúdios", "pilates"];
const EASE = [0.22, 1, 0.36, 1] as const;

const MOTTO = [
  { icon: Eye, text: "Enxergue antes.", anim: "animate-icon-pulse" },
  { icon: Brain, text: "Entenda melhor.", anim: "animate-icon-wiggle" },
  { icon: Zap, text: "Aja mais rápido.", anim: "animate-icon-pulse" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "center center"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.5 });
  const rotateX = useTransform(p, [0, 1], [34, 0]);
  const scale = useTransform(p, [0, 1], [0.86, 1]);
  const lift = useTransform(p, [0, 1], [60, 0]);
  const chipA = useTransform(p, [0, 1], [-70, 0]);
  const chipB = useTransform(p, [0, 1], [70, 0]);

  return (
    <section id="topo" className="relative overflow-hidden pt-28 sm:pt-36">
      {/* soft background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-20%] size-[46rem] rounded-full bg-rings mask-fade-radial opacity-70 lg:right-[-8%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-40 size-[28rem] rounded-full bg-primary-soft blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
        <div className="min-w-0">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex flex-col items-start gap-3.5 max-sm:items-center"
          >
            <Eyebrow>Inteligência para clínicas de saúde</Eyebrow>
            <div className="w-full overflow-hidden mask-fade-x">
              <ul className="flex w-max animate-marquee gap-2.5 hover:[animation-play-state:paused]">
                {[0, 1, 2, 3].flatMap((rep) =>
                  PILLS.map((pill) => (
                    <li
                      key={`${rep}-${pill}`}
                      aria-hidden={rep > 0}
                      className="rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-foreground shadow-card"
                    >
                      {pill}
                    </li>
                  )),
                )}
              </ul>
            </div>
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: EASE }}
            className="mt-7 max-w-2xl max-sm:mx-auto max-sm:text-center"
          >
            <span className="block text-[1.7rem] leading-[1.22] font-semibold tracking-tight text-brand sm:text-[2.15rem] sm:leading-[1.1] lg:text-[2.45rem]">
              Mais vendas, previsibilidade{" "}
              <br className="hidden sm:block" />
              e velocidade de execução
            </span>{" "}
            <span className="mt-1 block max-w-xl text-[0.95rem] leading-[1.5] font-medium text-foreground sm:text-base sm:leading-[1.4] lg:text-lg">
              na sua clínica, da recepção ao comercial, da agenda ao relacionamento com o paciente.
            </span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24, ease: EASE }}
            className="mt-5 max-w-xl max-sm:mx-auto max-sm:max-w-[38ch] max-sm:text-center text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            A Handi transforma os dados da sua empresa em prioridades e ações claras: o que mudou, o
            que merece atenção, quem deve agir e o que fazer agora. Sem trocar o sistema que você já
            usa.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.36, ease: EASE }}
            className="mt-8"
          >
            <CtaButton>Veja a Handi em ação</CtaButton>
          </motion.div>
        </div>

        {/* 3D brain */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
          className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-md lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="absolute inset-[6%] rounded-full bg-soft-fade shadow-soft"
          />
          <div aria-hidden="true" className="absolute inset-0 rounded-full bg-rings opacity-60" />
          <Brain3D className="absolute inset-0" />

          <div className="absolute top-[12%] left-0 animate-float max-sm:left-1/2 max-sm:-translate-x-1/2 rounded-[6px] border border-ink-line bg-ink px-3.5 py-2.5 text-ink-foreground shadow-device sm:px-4 sm:py-3">
            <p className="text-[0.6rem] font-medium tracking-wider text-ink-muted uppercase">
              Oportunidades abertas
            </p>
            <p className="text-xl font-semibold text-primary sm:text-2xl">148</p>
          </div>
          <div className="absolute right-0 bottom-[14%] animate-float max-sm:right-1/2 max-sm:translate-x-1/2 rounded-[6px] border border-ink-line bg-ink px-3.5 py-2.5 text-ink-foreground shadow-device [animation-delay:-3s] sm:px-4 sm:py-3">
            <p className="text-[0.6rem] font-medium tracking-wider text-ink-muted uppercase">
              Valor potencial
            </p>
            <p className="text-xl font-semibold text-success sm:text-2xl">R$ 86,6 mil</p>
          </div>
        </motion.div>
      </div>

      {/* product screen that unfolds in 3D with the scroll */}
      <div
        ref={stageRef}
        className="relative mx-auto mt-10 max-w-6xl px-4 sm:mt-16 sm:px-8"
        style={{ perspective: 1600 }}
      >
        <motion.div
          style={reduce ? {} : { rotateX, scale, y: lift, transformOrigin: "50% 100%" }}
          className="relative preserve-3d"
        >
          <DeviceFrame
            src={senseShot.url}
            alt="Tela da Handi com prioridades, indicadores e tendência de faturamento da clínica"
            eager
          />
          <motion.div
            style={reduce ? {} : { x: chipA }}
            className="absolute top-[18%] -left-2 hidden rounded-[6px] border border-border bg-card px-4 py-3 shadow-device sm:block lg:-left-10"
          >
            <p className="text-[0.65rem] font-semibold tracking-wider text-muted-foreground uppercase">
              Prioridade
            </p>
            <p className="text-3xl font-semibold text-primary">75</p>
          </motion.div>
          <motion.div
            style={reduce ? {} : { x: chipB }}
            className="absolute -right-2 bottom-[16%] hidden rounded-[6px] border border-border bg-card px-4 py-3 shadow-device sm:block lg:-right-10"
          >
            <p className="text-[0.65rem] font-semibold tracking-wider text-muted-foreground uppercase">
              No-show sem remarcação
            </p>
            <p className="text-3xl font-semibold text-foreground">21</p>
          </motion.div>
        </motion.div>
      </div>

      {/* motto */}
      <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-20 text-center sm:px-8 sm:pt-24 sm:pb-28">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.18em] text-primary-deep uppercase">
            Handi: O cérebro da sua clínica
          </p>
        </Reveal>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          {MOTTO.map((m, i) => (
            <Reveal key={m.text} delay={0.12 * i}>
              <span className="inline-flex items-center gap-3 rounded-full border border-border bg-card py-2 pr-6 pl-2 text-lg font-semibold tracking-tight shadow-card sm:text-2xl">
                <span className="grid size-10 place-items-center rounded-full bg-brand text-primary-foreground sm:size-11">
                  <m.icon className={`size-5 ${m.anim}`} />
                </span>
                {m.text}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
