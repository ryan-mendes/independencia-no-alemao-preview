import { Check, X } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { cenas, conteudoCurso } from "@/lib/vendas";

/** Faixa clara com "serve / não serve" e o que muda na semana. */
export default function ParaQuemServe() {
  const { muda } = conteudoCurso;
  return (
    <section className="bg-creme py-24 text-ink md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionTitle dark eyebrow="Antes de entrar" title="Serve para você? Seja honesta." />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal className="rounded-[1.75rem] bg-white p-7 ring-1 ring-ink/10 sm:p-9">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cta-strong">Serve para você se</p>
            <ul className="mt-6 space-y-4">
              {cenas.serve.map((t) => (
                <li key={t} className="flex gap-3 leading-relaxed text-ink-2">
                  <Check size={18} className="mt-1 shrink-0 text-cta" strokeWidth={2.6} />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="rounded-[1.75rem] bg-white/60 p-7 ring-1 ring-ink/10 sm:p-9">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red">Não serve se você</p>
            <ul className="mt-6 space-y-4">
              {cenas.naoServe.map((t) => (
                <li key={t} className="flex gap-3 leading-relaxed text-ink-2">
                  <X size={18} className="mt-1 shrink-0 text-red" strokeWidth={2.6} />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-24 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionTitle dark eyebrow={muda.eyebrow} title={muda.titulo} />
          <ol className="divide-y divide-ink/10 border-y border-ink/10">
            {muda.itens.map((t, i) => (
              <Reveal as="li" key={t} delay={i * 0.04} y={16} className="flex gap-5 py-5">
                <span className="text-sm font-semibold tabular-nums text-red">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg leading-snug text-ink">{t}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
