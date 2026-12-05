import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import Planos from "@/components/ui/Planos";
import SectionTitle from "@/components/ui/SectionTitle";
import { investimentoVendas as inv } from "@/lib/vendas";
import { img } from "@/lib/site";

/** Bloco de decisão: os dois planos e a garantia, sem distrações. */
export default function PlanosVendas() {
  return (
    <section id="planos" className="relative scroll-mt-16 overflow-hidden bg-night py-24 md:py-32">
      <div className="pointer-events-none absolute -right-40 top-20 h-[36rem] w-[36rem] rounded-full bg-cta/10 blur-[140px]" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-8">
        <SectionTitle center eyebrow={inv.eyebrow} title={inv.planosTitulo} description={inv.planosLead} />
        <div className="mt-14">
          <Planos />
        </div>

        <Reveal className="mt-14 grid items-center gap-8 rounded-[2rem] border border-white/[0.08] bg-night-2 p-7 sm:p-10 md:grid-cols-[auto_1fr]">
          <Image src={img.garantia} alt="Selo de garantia de 15 dias" width={800} height={800} className="mx-auto h-auto w-32 md:w-40" />
          <div>
            <h3 className="text-[clamp(1.4rem,2.6vw,2rem)] font-semibold tracking-[-0.03em] text-cream">{inv.garantiaTitulo}</h3>
            <p className="mt-3 leading-relaxed text-fog">{inv.garantiaTexto}</p>
            <Link href="/escolha-plano" className="mt-4 inline-block text-sm font-semibold text-gold underline-offset-4 hover:underline" data-clarity-event="ver_comparacao_vhs">
              Comparar com o preço da VHS
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
