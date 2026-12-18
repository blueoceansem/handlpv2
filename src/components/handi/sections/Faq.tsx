import { Plus } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Reveal } from "../ui";

const FAQ = [
  {
    q: "Funciona para a minha especialidade?",
    a: "A Handi atende clínicas de saúde, academias e estúdios de pilates e crossfit.",
  },
  {
    q: "Preciso trocar o sistema que já uso?",
    a: "Não. Sua equipe continua usando o mesmo sistema no dia a dia. A Handi se conecta a ele, lê os dados e mostra o que precisa de atenção. Se o seu sistema não permitir essa conexão, nós extraímos os dados dele para a Handi.",
  },
  {
    q: "E se a minha clínica ainda não tem sistema?",
    a: "Você pode começar pelo Handi CRM. Nele, a equipe registra quem pediu informação, acompanha cada pessoa até o agendamento e marca quando falar de novo.",
  },
  {
    q: "Quanto tempo leva para começar a usar?",
    a: "De 7 a 15 dias depois de contratar. Nesse período, entendemos como a sua clínica funciona, definimos com você as metas que serão acompanhadas e conectamos os dados do seu sistema.",
  },
  {
    q: "Meu sistema já tem relatórios. O que muda?",
    a: "O relatório traz os números, mas alguém precisa parar para analisar. A Handi faz essa análise todos os dias e já traz recomendações práticas e mostra por onde começar.",
  },
  {
    q: "A Handi decide pela minha equipe?",
    a: "Não. A Handi mostra o que está acontecendo, sugere o que fazer e organiza tudo em tarefas, com responsável e prazo. A decisão final é sempre sua e da sua equipe.",
  },
];

export function Faq() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="max-sm:mx-auto max-sm:max-w-[28ch] max-sm:text-center text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            Perguntas <span className="text-brand">frequentes</span>
          </h2>
        </Reveal>

        <Accordion type="single" collapsible defaultValue="faq-0" className="grid gap-3">
          {FAQ.map((item, i) => (
            <Reveal key={item.q} delay={0.05 * i}>
              <AccordionItem
                value={`faq-${i}`}
                className="group rounded-[6px] border border-border bg-card px-5 shadow-card transition-colors data-[state=open]:border-primary/50 sm:px-7"
              >
                <AccordionPrimitive.Header>
                  <AccordionPrimitive.Trigger className="grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 text-left text-base font-semibold max-sm:grid-cols-1 max-sm:justify-items-center max-sm:gap-2 max-sm:text-center tracking-tight sm:text-lg">
                    <span className="min-w-0">{item.q}</span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-foreground transition-all duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:bg-brand group-data-[state=open]:text-primary-foreground">
                      <Plus className="size-4" />
                    </span>
                  </AccordionPrimitive.Trigger>
                </AccordionPrimitive.Header>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            </Reveal>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
