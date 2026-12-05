import Reveal from "@/components/motion/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { resultados } from "@/lib/vendas";

/** Recados de alunos (texto), em colunas de revista. */
export default function Mensagens() {
  return (
    <section className="bg-night py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionTitle eyebrow="Nas palavras delas" title={resultados.mensagensTitulo} description={resultados.mensagensLead} />
        <div className="mt-14 columns-1 gap-5 md:columns-2 lg:columns-3">
          {resultados.mensagens.map((m, i) => (
            <Reveal key={i} y={24} className="mb-5 break-inside-avoid rounded-[1.5rem] border border-white/[0.08] bg-night-2 p-6">
              <blockquote className="leading-relaxed text-cream/90">“{m.texto}”</blockquote>
              <p className="mt-3 text-sm font-semibold text-gold">{m.autor}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-fog">{resultados.fecho}</p>
      </div>
    </section>
  );
}
