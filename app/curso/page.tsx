import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Modulos from "@/components/home/Modulos";
import Bonus from "@/components/home/Bonus";
import ParaQuemServe from "@/components/vendas/ParaQuemServe";
import CtaPagina from "@/components/vendas/CtaPagina";
import { conteudoCurso } from "@/lib/vendas";
import { img } from "@/lib/site";

export const metadata: Metadata = {
  title: "O curso: do A1 ao C1 em 15 minutos por dia | Independência no Alemão",
  description: "Módulos, aulas ao vivo toda terça, frases com áudio de nativos, Anki pronto e professor 24h com IA.",
};

export default function CursoPage() {
  return (
    <main>
      <PageHero
        breadcrumb="O curso"
        eyebrow={conteudoCurso.eyebrow}
        title={conteudoCurso.titulo}
        destaque={["15", "minutos"]}
        description={conteudoCurso.lead}
        fundo={img.ravillePonte}
      />
      <Modulos />
      <Bonus />
      <ParaQuemServe />
      <CtaPagina evento="curso_ver_planos" titulo={conteudoCurso.muda.cta} />
    </main>
  );
}
