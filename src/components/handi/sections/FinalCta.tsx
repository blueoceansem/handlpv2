import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

import faturamentoShot from "@/assets/handi-faturamento.webp.asset.json";
import produtosShot from "@/assets/handi-produtos.webp.asset.json";
import { CtaButton, DeviceFrame, Reveal } from "../ui";

export function FinalCta() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.5 });
  const rotateY = useTransform(p, [0, 0.5, 1], [-34, -20, -8]);
  const rotateX = useTransform(p, [0, 0.5, 1], [16, 8, 2]);
  const backY = useTransform(p, [0, 1], [60, -40]);
  const frontY = useTransform(p, [0, 1], [-30, 40]);

  return (
    <section className="px-3 sm:px-6">
      <div
        ref={ref}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-md bg-brand text-primary-foreground shadow-soft"
      >
        <div
          aria-hidden="true"
          style={{
            ["--rings-color" as string]: "var(--background)",
            ["--rings-x" as string]: "85%",
            ["--rings-y" as string]: "20%",
          }}
          className="pointer-events-none absolute inset-0 bg-rings opacity-80"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-10 sm:py-20 lg:grid-cols-[1fr_0.95fr] lg:gap-8">
          <div className="min-w-0">
            <Reveal>
              <div className="rounded-[6px] bg-ink p-6 text-ink-foreground shadow-device sm:p-9">
                <h2 className="max-sm:mx-auto max-sm:max-w-[28ch] max-sm:text-center text-3xl leading-[1.15] font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.6rem]">
                  <span className="text-primary">Veja a Handi funcionando</span> em uma clínica como
                  a sua
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-muted max-sm:mx-auto max-sm:max-w-[38ch] max-sm:text-center sm:text-lg">
                  Responda algumas perguntas rápidas e nossa equipe chama você no WhatsApp para
                  marcar a demonstração.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.15} className="mt-7">
              <CtaButton>Agende sua demo</CtaButton>
            </Reveal>
          </div>

          <div className="relative min-w-0" style={{ perspective: 1400 }}>
            <motion.div
              style={reduce ? {} : { rotateX, rotateY }}
              className="relative preserve-3d lg:-mr-24"
            >
              <motion.div style={reduce ? {} : { y: backY, z: -60 }} className="ml-auto w-[88%] max-sm:mx-auto">
                <DeviceFrame
                  src={produtosShot.url}
                  alt="Tela da Handi com análise de procedimentos e atendimentos por período"
                />
              </motion.div>
              <motion.div style={reduce ? {} : { y: frontY, z: 50 }} className="-mt-[30%] w-[84%] max-sm:mx-auto">
                <DeviceFrame
                  src={faturamentoShot.url}
                  alt="Tela da Handi com o faturamento da clínica por período"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
