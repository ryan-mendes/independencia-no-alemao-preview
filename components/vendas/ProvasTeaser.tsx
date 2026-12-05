import Reveal from "@/components/motion/Reveal";
import Botao from "@/components/ui/Botao";
import SectionTitle from "@/components/ui/SectionTitle";
import YouTube from "@/components/ui/YouTube";
import { resultados } from "@/lib/vendas";

// Recados escolhidos: consulta sozinha, burocracia sem tradutor, 8 anos de Alemanha.
const ESCOLHIDOS = [3, 4, 8];

/** Um depoimento em vídeo e três recados. O resto fica em /depoimentos. */
export default function ProvasTeaser() {
  const destaque = resultados.videos[0];
  return (
    <section className="bg-night py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionTitle eyebrow={resultados.eyebrow} title={resultados.titulo} />
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <Reveal>
            <YouTube id={destaque.id} titulo="Depoimento da aluna Silvânia" />
            <h3 className="mt-6 text-xl font-semibold leading-snug text-cream">{destaque.chamada}</h3>
            <p className="mt-2 leading-relaxed text-fog">{destaque.texto}</p>
          </Reveal>
          <ul className="space-y-4">
            {ESCOLHIDOS.map((n, i) => {
              const m = resultados.mensagens[n];
              return (
                <Reveal as="li" key={n} delay={i * 0.08} className="rounded-[1.5rem] border border-white/[0.08] bg-night-2 p-6">
                  <blockquote className="leading-relaxed text-cream/90">“{m.texto}”</blockquote>
                  <p className="mt-3 text-sm font-semibold text-gold">{m.autor}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
        <Reveal className="mt-12 flex flex-col gap-3 sm:flex-row">
          <Botao href="/depoimentos" variante="ghost" evento="ver_depoimentos">
            Ver mais histórias de alunas
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
