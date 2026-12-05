import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import Botao from "@/components/ui/Botao";
import SectionTitle from "@/components/ui/SectionTitle";
import { metodoAdd } from "@/lib/vendas";

function Fluxo({ rotulo, passos, ativo }: { rotulo: string; passos: string[]; ativo?: boolean }) {
  return (
    <div className={`rounded-2xl p-5 sm:p-6 ${ativo ? "bg-gold/[0.08] ring-1 ring-gold/40" : "bg-white/[0.03] ring-1 ring-white/10"}`}>
      <p className={`text-xs font-semibold uppercase tracking-[0.24em] ${ativo ? "text-gold" : "text-fog"}`}>{rotulo}</p>
      <ol className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
        {passos.map((p, i) => (
          <li key={p} className="flex items-center gap-3">
            <span className={`text-lg font-semibold sm:text-xl ${ativo ? "text-cream" : "text-fog/70"}`}>{p}</span>
            {i < passos.length - 1 && <ArrowRight size={18} className={ativo ? "text-gold" : "text-fog/40"} />}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Resumo do método na Home. O detalhe fica em /metodo. */
export default function MetodoTeaser() {
  return (
    <section className="relative overflow-hidden bg-night-2 py-24 md:py-32">
      <div className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-red/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionTitle eyebrow={metodoAdd.eyebrow} title={metodoAdd.titulo} description={metodoAdd.lead} />
          <Reveal className="space-y-4 lg:pt-16">
            <Fluxo rotulo="Na escola" passos={metodoAdd.escola} />
            <Fluxo rotulo="No Método ADD" passos={metodoAdd.add} ativo />
            <p className="pt-2 text-sm text-fog">{metodoAdd.rotina}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {metodoAdd.pilares.map((p, i) => (
            <Reveal key={p.titulo} delay={i * 0.08} className="rounded-[1.5rem] border border-white/[0.08] bg-night p-7">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">Pilar {i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold text-cream">{p.titulo}</h3>
              <p lang="de" className="mt-2 font-light italic text-gold/90">
                {p.de}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-fog">{p.agora.charAt(0).toUpperCase() + p.agora.slice(1)}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <Botao href="/metodo" variante="ghost" evento="ver_metodo">
            Ver o método por dentro
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
