import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Depoimentos from "@/components/home/Depoimentos";
import Mensagens from "@/components/vendas/Mensagens";
import CtaPagina from "@/components/vendas/CtaPagina";
import { resultados } from "@/lib/vendas";
import { img } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resultados de alunos | Independência no Alemão",
  description: resultados.mensagensLead,
};

export default function DepoimentosPage() {
  return (
    <main>
      <PageHero
        breadcrumb="Resultados"
        eyebrow={resultados.eyebrow}
        title={resultados.titulo}
        destaque={["mudou."]}
        description={resultados.mensagensLead}
        fundo={img.ravilleNeve}
      />
      <Depoimentos />
      <Mensagens />
      <CtaPagina evento="depoimentos_ver_planos" titulo={resultados.cta} />
    </main>
  );
}
