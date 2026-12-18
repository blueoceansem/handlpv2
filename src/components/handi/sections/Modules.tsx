import { Mic } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState, type ReactNode } from "react";

import clientesShot from "@/assets/handi-clientes.webp.asset.json";
import kanbanShot from "@/assets/handi-crm-kanban.webp.asset.json";
import recorrenciasShot from "@/assets/handi-recorrencias.webp.asset.json";
import senseShot from "@/assets/handi-sense-ai.webp.asset.json";
import tarefasShot from "@/assets/handi-tarefas.webp.asset.json";
import vendasShot from "@/assets/handi-vendas.webp.asset.json";
import { cn } from "@/lib/utils";
import { CtaButton, DeviceFrame, Reveal } from "../ui";

const EXAMPLES = [
  "Quais pacientes deveriam ter retornado este mês?",
  "Por que nossa conversão caiu?",
  "Qual unidade está saindo da meta?",
  "Onde temos capacidade ociosa na agenda?",
  "Quanto devemos faturar se mantivermos o ritmo atual?",
];

/** Two stacked product screens that turn in 3D as the row scrolls through the viewport. */
function ScreenStack({
  front,
  back,
  frontAlt,
  backAlt,
  flip,
}: {
  front: string;
  back: string;
  frontAlt: string;
  backAlt: string;
  flip: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.5 });
  const dir = flip ? -1 : 1;
  const rotateY = useTransform(p, [0, 0.5, 1], [-20 * dir, -7 * dir, 6 * dir]);
  const rotateX = useTransform(p, [0, 0.5, 1], [12, 3, -5]);
  const backY = useTransform(p, [0, 1], [50, -50]);
  const frontY = useTransform(p, [0, 1], [-24, 24]);

  return (
    <div ref={ref} className="relative py-6 sm:py-10" style={{ perspective: 1500 }}>
      <div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full bg-primary-soft blur-3xl"
      />
      <motion.div style={reduce ? {} : { rotateX, rotateY }} className="relative preserve-3d">
        <motion.div
          style={reduce ? {} : { y: backY, z: -60 }}
          className={cn("w-[86%] opacity-90 max-sm:mx-auto", flip ? "ml-auto" : "mr-auto")}
        >
          <DeviceFrame src={back} alt={backAlt} />
        </motion.div>
        <motion.div
          style={reduce ? {} : { y: frontY, z: 40 }}
          className={cn("-mt-[32%] w-[82%] max-sm:mx-auto", flip ? "mr-auto" : "ml-auto")}
        >
          <DeviceFrame src={front} alt={frontAlt} />
        </motion.div>
      </motion.div>
    </div>
  );
}

/** Chat mock where the visitor picks one of the example questions. */
function AgentsDemo() {
  const [selected, setSelected] = useState(0);
  const question = EXAMPLES[selected] ?? EXAMPLES[0];

  return (
    <div className="relative py-6 sm:py-10">
      <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-primary-soft blur-3xl" />
      <div className="relative overflow-hidden rounded-md border border-ink-line bg-ink p-5 text-ink-foreground shadow-device sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 size-80 rounded-full bg-rings mask-fade-radial opacity-60"
        />
        <div className="relative flex items-center justify-between gap-3 max-sm:flex-col">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-brand text-primary-foreground">
              <Mic className="size-4.5 animate-icon-pulse" />
            </span>
            <span className="text-sm font-semibold tracking-wide">HANDI AGENTS</span>
          </div>
          <div aria-hidden="true" className="flex h-8 items-center gap-1">
            {Array.from({ length: 14 }, (_, i) => (
              <span
                key={i}
                style={{ animationDelay: `${-i * 0.12}s`, height: `${30 + ((i * 37) % 70)}%` }}
                className="w-1 animate-wave rounded-full bg-primary"
              />
            ))}
          </div>
        </div>

        <div className="relative mt-6 min-h-28 sm:min-h-32">
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="ml-auto w-fit max-w-[90%] max-sm:mx-auto rounded-md rounded-br-sm bg-brand px-5 py-3.5 text-base leading-snug font-medium text-primary-foreground sm:text-lg"
          >
            {question}
          </motion.div>
          <div
            aria-hidden="true"
            className="mt-3 flex w-fit items-center gap-1.5 max-sm:mx-auto rounded-md rounded-bl-sm bg-ink-soft px-4 py-3.5"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{ animationDelay: `${i * 0.2}s` }}
                className="size-2 animate-dot-blink rounded-full bg-ink-muted"
              />
            ))}
          </div>
        </div>

        <p className="relative mt-6 text-xs font-semibold tracking-widest text-ink-muted uppercase">
          Exemplos:
        </p>
        <ul className="relative mt-3 flex flex-wrap gap-2 max-sm:justify-center">
          {EXAMPLES.map((example, i) => (
            <li key={example}>
              <button
                type="button"
                onClick={() => setSelected(i)}
                aria-pressed={i === selected}
                className={cn(
                  "cursor-pointer rounded-2xl border px-3.5 py-2 text-left text-xs leading-snug max-sm:text-center transition-colors sm:text-sm",
                  i === selected
                    ? "border-primary bg-primary/15 text-ink-foreground"
                    : "border-ink-line bg-ink-soft text-ink-muted hover:border-primary/50 hover:text-ink-foreground",
                )}
              >
                {example}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ModuleRow({
  index,
  name,
  role,
  lead,
  body,
  visual,
  flip,
}: {
  index: number;
  name: string;
  role: string;
  lead: string;
  body: string;
  visual: ReactNode;
  flip: boolean;
}) {
  return (
    <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-16">
      <Reveal className={cn("min-w-0", flip && "lg:order-2")}>
        <div className="flex items-center gap-4 max-sm:justify-center">
          <span className="text-5xl leading-none font-semibold text-brand tabular-nums sm:text-6xl">
            {String(index).padStart(2, "0")}
          </span>
          <span className="h-px flex-1 bg-border max-sm:hidden" />
        </div>
        <p className="mt-5 flex flex-wrap items-center max-sm:justify-center gap-x-2 gap-y-1 text-sm font-semibold tracking-wide">
          <span className="rounded-full bg-foreground px-3.5 py-1.5 text-background">{name}</span>
          <span aria-hidden="true" className="text-primary">
            ·
          </span>
          <span className="text-primary-deep">{role}</span>
        </p>
        <h3 className="mt-5 text-2xl leading-snug font-semibold tracking-tight text-balance sm:text-3xl">
          {lead}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{body}</p>
      </Reveal>
      <div className={cn("min-w-0", flip && "lg:order-1")}>{visual}</div>
    </div>
  );
}

export function Modules() {
  return (
    <section className="relative overflow-hidden bg-soft-band py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="max-sm:mx-auto max-sm:max-w-[28ch] max-sm:text-center text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            A Handi trabalha pela sua operação <span className="text-brand">todos os dias</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl max-sm:max-w-[38ch] max-sm:text-center text-base leading-relaxed text-muted-foreground sm:text-lg">
            Quatro módulos integrados que monitoram, investigam e colocam sua equipe em ação
          </p>
        </Reveal>

        <div className="mt-14 grid gap-16 sm:mt-20 sm:gap-24">
          <ModuleRow
            index={1}
            name="HANDI SENSE AI"
            role="Entende e prioriza"
            lead="Encontra o que precisa de atenção antes de você procurar."
            body="Acompanha continuamente agenda, atendimento, vendas, retornos e metas, indicando a próxima ação para a equipe."
            flip={false}
            visual={
              <ScreenStack
                flip={false}
                back={clientesShot.url}
                backAlt="Tela da Handi com profissionais monitorados e metas"
                front={senseShot.url}
                frontAlt="Tela da Handi com prioridades e sinais da clínica"
              />
            }
          />
          <ModuleRow
            index={2}
            name="HANDI AGENTS"
            role="Investiga e responde"
            lead="Converse por texto ou voz com agentes que conhecem os dados da sua clínica."
            body="Cruza informações, investiga causas e entrega recomendações sem relatórios manuais."
            flip
            visual={<AgentsDemo />}
          />
          <ModuleRow
            index={3}
            name="HANDI CRM"
            role="Coloca em execução"
            lead="Transforma inteligência em rotina: organiza follow-ups, retornos e oportunidades com responsável e prazo."
            body="A Handi encontra e acompanha enquanto sua equipe executa."
            flip={false}
            visual={
              <ScreenStack
                flip={false}
                back={tarefasShot.url}
                backAlt="Tela da Handi com tarefas e prioridades da equipe"
                front={kanbanShot.url}
                frontAlt="Tela do Handi CRM com o funil de oportunidades em colunas"
              />
            }
          />
          <ModuleRow
            index={4}
            name="HANDI ADVISOR"
            role="Acompanha a gestão"
            lead="Seu conselheiro (Advisior) já chega com os números e prioridades apoiados por toda a inteligência produzida pelo Sense AI, Agents e CRM, sem reuniões gastas caçando dados."
            body="A tecnologia acompanha sua operação e seu Advisor acompanha suas decisões."
            flip
            visual={
              <ScreenStack
                flip
                back={recorrenciasShot.url}
                backAlt="Tela da Handi com recorrências e oportunidades"
                front={vendasShot.url}
                frontAlt="Tela da Handi com a análise geral de vendas da clínica"
              />
            }
          />
        </div>

        <Reveal className="mt-14 flex justify-center sm:mt-20">
          <CtaButton>Conheça a Handi</CtaButton>
        </Reveal>
      </div>
    </section>
  );
}
