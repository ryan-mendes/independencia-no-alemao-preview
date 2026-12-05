import Reveal from "@/components/motion/Reveal";
import Botao from "@/components/ui/Botao";
import { investimentoVendas } from "@/lib/vendas";
import { links } from "@/lib/site";

/** Faixa curta no fim de cada página interna, levando de volta aos planos. */
export default function CtaPagina({ titulo = "Pronta pra treinar a sua voz?", evento = "pagina_ver_planos" }: { titulo?: string; evento?: string }) {
  return (
    <section className="border-t border-white/[0.06] bg-night-2 py-20 md:py-24">
      <Reveal className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 px-4 sm:px-8 md:flex-row md:items-center">
        <div>
          <h2 className="text-[clamp(1.7rem,3.4vw,2.6rem)] font-semibold leading-tight tracking-[-0.03em] text-cream">{titulo}</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-fog">{investimentoVendas.planosLead}</p>
        </div>
        <Botao href={links.ctaPrincipal} evento={evento} className="shrink-0 max-sm:w-full">
          Ver os planos
        </Botao>
      </Reveal>
    </section>
  );
}
