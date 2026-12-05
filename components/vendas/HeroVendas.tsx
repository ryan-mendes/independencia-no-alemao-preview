"use client";

import Image from "next/image";
import { useRef } from "react";
import { Check } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Botao from "@/components/ui/Botao";
import YouTube from "@/components/ui/YouTube";
import { heroVendas as h } from "@/lib/vendas";
import { img, links } from "@/lib/site";

const PALAVRAS = h.titulo.split(" ");
const DESTAQUE = new Set(h.destaque);

/** Primeira dobra da página de venda: promessa, vídeo da aula e um único botão. */
export default function HeroVendas() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fundoY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const fundoScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.18]);
  const palavraY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section ref={ref} className="letterbox relative isolate overflow-hidden bg-night pb-16 pt-28 md:pb-24 md:pt-36">
      {/* Foto do Raville bem apagada, só como atmosfera */}
      <motion.div className="absolute inset-0 -z-20 opacity-30" style={reduce ? undefined : { y: fundoY, scale: fundoScale }}>
        <Image src={img.ravillePonte} alt="" fill priority sizes="100vw" className="object-cover object-[70%_30%]" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/90 to-night/60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-transparent to-night/70" />

      <motion.p
        aria-hidden
        lang="de"
        style={reduce ? undefined : { y: palavraY }}
        className="pointer-events-none absolute -right-6 bottom-[8%] -z-10 hidden select-none text-[clamp(6rem,16vw,15rem)] font-bold leading-none tracking-[-0.05em] text-transparent opacity-30 [-webkit-text-stroke:1px_rgba(254,206,0,0.4)] lg:block"
      >
        Hallo?
      </motion.p>

      <div className="veil pointer-events-none absolute inset-0 z-40 bg-black" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="min-w-0">
          <p className="fade-up mb-6 flex items-start gap-3 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.22em] text-gold sm:text-xs" style={{ "--d": "0.4s" } as React.CSSProperties}>
            <span className="flag-line mt-[0.55em] h-[2px] w-8 shrink-0" aria-hidden />
            {h.eyebrow}
          </p>
          <h1 className="text-[clamp(2.4rem,5.6vw,4.9rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-cream text-balance">
            {PALAVRAS.map((w, i) => (
              <span key={i}>
                <span className="word-mask">
                  <span style={{ "--i": i } as React.CSSProperties} className={DESTAQUE.has(w) ? "text-gold-grad" : undefined}>
                    {w}
                  </span>
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="fade-up mt-6 max-w-xl text-lg leading-relaxed text-fog md:text-xl" style={{ "--d": "1.1s" } as React.CSSProperties}>
            {h.lead}
          </p>
          <div className="fade-up mt-9 flex flex-col items-start gap-3" style={{ "--d": "1.3s" } as React.CSSProperties}>
            <Botao href={links.ctaPrincipal} evento="hero_quero_entrar" className="max-sm:w-full">
              {h.cta}
            </Botao>
            <p className="text-sm text-fog/80">{h.micro}</p>
          </div>
        </div>

        <div id="aula" className="fade-up min-w-0 scroll-mt-24" style={{ "--d": "0.9s" } as React.CSSProperties}>
          <YouTube id={h.video} titulo="Aula gratuita: os 3 erros que te mantêm calada" />
          <p className="mt-4 text-sm font-medium text-cream/90">{h.videoLegenda}</p>
          <ul className="mt-5 space-y-3">
            {h.topicos.map((t) => (
              <li key={t} className="flex gap-3 text-[15px] leading-snug text-fog">
                <Check size={18} className="mt-0.5 shrink-0 text-cta" strokeWidth={2.6} />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="fade-up mx-auto mt-14 max-w-7xl px-4 sm:px-8 md:mt-20" style={{ "--d": "1.6s" } as React.CSSProperties}>
        <dl className="grid grid-cols-3 divide-x divide-white/10 border-y border-white/10">
          {h.stats.map((s) => (
            <div key={s.rotulo} className="px-2 py-5 text-center sm:px-6">
              <dt className="sr-only">{s.rotulo}</dt>
              <dd>
                <span className="block text-[clamp(1.4rem,3.2vw,2.4rem)] font-semibold tracking-[-0.03em] text-cream">{s.valor}</span>
                <span className="mt-1 block text-[11px] leading-snug text-fog sm:text-sm">{s.rotulo}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
