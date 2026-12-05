import TextReveal from "@/components/cine/TextReveal";
import Reveal from "@/components/motion/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { frasesRua } from "@/lib/vendas";

/** Frases em alemão que acendem letra por letra, com a tradução logo abaixo. */
export default function FrasesRua() {
  return (
    <section className="bg-night py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <SectionTitle eyebrow={frasesRua.eyebrow} title={frasesRua.titulo} />
        <ul className="mt-14 space-y-10 md:space-y-12">
          {frasesRua.pares.map((f) => (
            <li key={f.de} className="border-b border-white/[0.07] pb-8">
              <TextReveal lang="de" modo="letra" text={f.de} className="text-[clamp(1.6rem,3.6vw,2.8rem)] font-semibold tracking-[-0.03em] text-cream" />
              <p className="mt-2 text-lg text-fog">{f.pt}</p>
            </li>
          ))}
        </ul>
        <Reveal className="mt-16 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-white/[0.03] p-6 ring-1 ring-white/10">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-fog">Na escola</p>
            <p lang="de" className="mt-3 text-lg text-fog/80 line-through decoration-red/60">
              {frasesRua.escola}
            </p>
          </div>
          <div className="rounded-2xl bg-gold/[0.08] p-6 ring-1 ring-gold/40">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">Na rua</p>
            <p lang="de" className="mt-3 text-lg font-semibold text-cream">
              {frasesRua.rua}
            </p>
          </div>
        </Reveal>
        <p className="mt-6 text-fog">{frasesRua.fecho}</p>
      </div>
    </section>
  );
}
