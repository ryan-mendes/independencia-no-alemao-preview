import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Raville from "@/components/home/Raville";
import TextReveal from "@/components/cine/TextReveal";
import Reveal from "@/components/motion/Reveal";
import CtaPagina from "@/components/vendas/CtaPagina";
import { ravilleVendas } from "@/lib/vendas";
import { img } from "@/lib/site";

export const metadata: Metadata = {
  title: "Quem é o Raville | Independência no Alemão",
  description: "Jurista e músico, chegou à Alemanha em 2017 e criou o Método ADD, o Alemão do Dia a Dia.",
};

export default function RavillePage() {
  return (
    <main>
      <PageHero
        breadcrumb="Raville"
        eyebrow={ravilleVendas.eyebrow}
        title={ravilleVendas.titulo}
        destaque={["intérprete.”"]}
        fundo={img.ravillePonte}
      />
      <section className="bg-night pb-24 md:pb-32">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-lg leading-relaxed text-fog sm:px-8 md:text-xl">
          {ravilleVendas.paragrafos.map((p, i) => (
            <Reveal key={p} delay={i * 0.04}>
              <p className={i === 1 ? "text-cream" : undefined}>{p}</p>
            </Reveal>
          ))}
          <div className="border-l-2 border-gold pl-6 pt-6">
            <TextReveal as="blockquote" text={`“${ravilleVendas.citacao}”`} className="text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-tight tracking-[-0.02em] text-cream" />
          </div>
        </div>
      </section>
      <Raville />
      <CtaPagina evento="raville_ver_planos" />
    </main>
  );
}
