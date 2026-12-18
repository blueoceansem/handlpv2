import { createFileRoute } from "@tanstack/react-router";

import { LeadDialogProvider } from "@/components/handi/lead-dialog";
import { Faq } from "@/components/handi/sections/Faq";
import { Features } from "@/components/handi/sections/Features";
import { FinalCta } from "@/components/handi/sections/FinalCta";
import { Footer } from "@/components/handi/sections/Footer";
import { Header } from "@/components/handi/sections/Header";
import { Hero } from "@/components/handi/sections/Hero";
import { Modules } from "@/components/handi/sections/Modules";
import { Pains } from "@/components/handi/sections/Pains";
import { Steps } from "@/components/handi/sections/Steps";

const TITLE = "Handi | O cérebro da sua clínica";
const DESCRIPTION =
  "A Handi transforma os dados da sua clínica em prioridades e ações claras: mais vendas, previsibilidade e velocidade de execução, sem trocar o sistema que você já usa.";

// No og:image here, so hosting can supply the project's social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <LeadDialogProvider>
      <Header />
      <main className="max-sm:text-center">
        <Hero />
        <Pains />
        <Features />
        <Modules />
        <Steps />
        <FinalCta />
        <Faq />
      </main>
      <Footer />
    </LeadDialogProvider>
  );
}
