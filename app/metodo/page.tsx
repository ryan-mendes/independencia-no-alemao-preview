import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Metodo from "@/components/home/Metodo";
import Niveis from "@/components/home/Niveis";
import FrasesRua from "@/components/vendas/FrasesRua";
import CtaPagina from "@/components/vendas/CtaPagina";
import { metodoAdd } from "@/lib/vendas";
import { img } from "@/lib/site";

export const metadata: Metadata = {
  title: "Método ADD: primeiro a voz, depois a regra | Independência no Alemão",
  description: metodoAdd.lead,
};

export default function MetodoPage() {
  return (
    <main>
      <PageHero
        breadcrumb="Método"
        eyebrow={metodoAdd.eyebrow}
        title={metodoAdd.titulo}
        destaque={["voz."]}
        description={metodoAdd.lead}
        fundo={img.ravilleNeve}
      />
      <Metodo />
      <FrasesRua />
      <Niveis />
      <CtaPagina evento="metodo_ver_planos" />
    </main>
  );
}
