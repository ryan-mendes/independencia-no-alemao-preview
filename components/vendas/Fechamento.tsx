import Image from "next/image";
import Parallax from "@/components/cine/Parallax";
import TextReveal from "@/components/cine/TextReveal";
import Reveal from "@/components/motion/Reveal";
import Botao from "@/components/ui/Botao";
import { fechamento } from "@/lib/vendas";
import { img, links } from "@/lib/site";

/** Último quadro da Home: frase que acende e os dois caminhos (comprar ou ver a aula). */
export default function Fechamento() {
  return (
    <section className="relative isolate overflow-hidden bg-night py-28 md:py-40">
      <Parallax speed={0.15} className="absolute inset-0 -z-10 opacity-35">
        <Image src={img.ravilleNeve} alt="" fill sizes="100vw" className="object-cover object-[50%_35%]" />
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-night via-night/70 to-night" />
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-8">
        <span className="flag-line mx-auto block h-[3px] w-16" aria-hidden />
        <TextReveal
          as="h2"
          text={fechamento.titulo}
          base={0.18}
          className="mt-8 text-[clamp(2.1rem,5vw,4.2rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-cream text-balance"
        />
        <Reveal>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-fog">{fechamento.texto}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Botao href={links.ctaPrincipal} evento="final_quero_falar">
              {fechamento.cta}
            </Botao>
            <Botao href="#aula" variante="ghost" evento="final_ver_aula">
              {fechamento.cta2}
            </Botao>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
