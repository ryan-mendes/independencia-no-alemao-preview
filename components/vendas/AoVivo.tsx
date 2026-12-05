import { CalendarClock, Check, X } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import Botao from "@/components/ui/Botao";
import SectionTitle from "@/components/ui/SectionTitle";
import { aoVivo, tentativas } from "@/lib/vendas";
import { links } from "@/lib/site";

/** Faixa clara: o que a pessoa já tentou, e o que falta (as aulas ao vivo de terça). */
export default function AoVivo() {
  return (
    <section className="bg-creme py-24 text-ink md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <SectionTitle dark eyebrow={tentativas.eyebrow} title={tentativas.titulo} description={tentativas.lead} />
          <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
            {tentativas.itens.map((t, i) => (
              <Reveal as="li" key={t.nome} delay={i * 0.05} y={16} className="grid gap-1 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <span className="font-semibold text-ink">{t.nome}</span>
                <span className="text-[15px] leading-relaxed text-ink-2">
                  Entrega {t.entrega}{" "}
                  <span className="inline-flex items-baseline gap-1 text-red">
                    <X size={14} className="translate-y-0.5" strokeWidth={2.6} />
                    Mas {t.trava}
                  </span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className="lg:pt-24">
          <div className="sticky top-28 rounded-[2rem] bg-night p-8 text-cream shadow-[0_40px_90px_-40px_rgba(0,0,0,0.55)] sm:p-10">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-gold/15 text-gold">
              <CalendarClock size={24} strokeWidth={1.8} />
            </span>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.24em] text-gold">{aoVivo.eyebrow}</p>
            <h3 className="mt-3 text-[clamp(1.6rem,2.8vw,2.3rem)] font-semibold leading-tight tracking-[-0.03em]">{aoVivo.titulo}</h3>
            <p className="mt-4 leading-relaxed text-fog">{aoVivo.lead}</p>
            <ul className="mt-6 space-y-3">
              {aoVivo.itens.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] text-cream/90">
                  <Check size={18} className="mt-0.5 shrink-0 text-cta" strokeWidth={2.6} />
                  {t}
                </li>
              ))}
            </ul>
            <Botao href={links.ctaPrincipal} evento="aovivo_quero_entrar" className="mt-8 w-full">
              {aoVivo.cta}
            </Botao>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
