import TextReveal from "@/components/cine/TextReveal";
import Reveal from "@/components/motion/Reveal";
import { cenas } from "@/lib/vendas";

/** As cenas do dia a dia acendem palavra por palavra, uma de cada vez, conforme a rolagem. */
export default function Cenas() {
  return (
    <section className="bg-night py-24 md:py-36">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
            <span className="flag-line h-[2px] w-8" aria-hidden />
            {cenas.eyebrow}
          </p>
          <h2 className="max-w-3xl text-[clamp(1.9rem,4vw,3.2rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-cream text-balance">{cenas.titulo}</h2>
        </Reveal>
        <ol className="mt-14 space-y-10 md:mt-20 md:space-y-14">
          {cenas.itens.map((c, i) => (
            <li key={c} className="grid gap-3 md:grid-cols-[4rem_1fr]">
              <span className="pt-2 text-sm font-semibold tabular-nums text-gold/80">{String(i + 1).padStart(2, "0")}</span>
              <TextReveal text={c} className="text-[clamp(1.35rem,2.7vw,2.2rem)] font-medium leading-snug tracking-[-0.02em] text-cream" />
            </li>
          ))}
        </ol>
        <Reveal className="mt-16 border-l-2 border-gold pl-6 md:ml-16 md:mt-24">
          <p className="text-[clamp(1.4rem,2.8vw,2.2rem)] font-semibold leading-snug tracking-[-0.02em] text-gold-grad">{cenas.fecho}</p>
          <p className="mt-3 text-lg text-fog">{cenas.fecho2}</p>
        </Reveal>
      </div>
    </section>
  );
}
