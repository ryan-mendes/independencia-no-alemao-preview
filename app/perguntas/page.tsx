import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import Faq from "@/components/home/Faq";
import Reveal from "@/components/motion/Reveal";
import Botao from "@/components/ui/Botao";
import CtaPagina from "@/components/vendas/CtaPagina";
import { faq } from "@/lib/conteudo";
import { faqVendas } from "@/lib/vendas";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Perguntas frequentes | Independência no Alemão",
  description: "Tempo de estudo, aulas ao vivo, garantia de 15 dias, níveis do A1 ao C1 e como funciona a matrícula.",
};

// Perguntas da copy nova primeiro; depois as do site atual que não repetem o mesmo assunto.
const normaliza = (s: string) => s.toLowerCase().normalize("NFD").replace(/[^a-z ]/g, "");
const vistas = new Set(faqVendas.map((f) => normaliza(f.p)));
const todas = [...faqVendas, ...faq.filter((f) => !vistas.has(normaliza(f.p)))];

export default function PerguntasPage() {
  return (
    <main>
      <PageHero breadcrumb="Perguntas" eyebrow="Perguntas frequentes" title="Tudo o que perguntam antes de entrar." destaque={["antes"]} />
      <Faq itens={todas} titulo="Ficou alguma dúvida?" />
      <section className="bg-paper pb-24 text-ink">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-5 border-t border-ink/10 px-4 pt-16 text-center sm:px-8">
          <MessageCircle size={32} className="text-cta" strokeWidth={1.6} />
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">Não achou a sua pergunta?</h2>
          <Botao href={links.whatsapp} evento="perguntas_whatsapp">
            Perguntar no WhatsApp
          </Botao>
        </Reveal>
      </section>
      <CtaPagina evento="perguntas_ver_planos" />
    </main>
  );
}
