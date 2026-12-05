"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { links } from "@/lib/site";

/**
 * Barra fixa no celular: aparece depois da primeira dobra e some
 * quando os planos estão na tela (não cobre o botão de compra).
 */
export default function BarraCta() {
  const [passouHero, setPassouHero] = useState(false);
  const [planosVisiveis, setPlanosVisiveis] = useState(false);

  useEffect(() => {
    const onScroll = () => setPassouHero(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const alvo = document.getElementById("planos");
    const io = alvo ? new IntersectionObserver(([e]) => setPlanosVisiveis(e.isIntersecting), { threshold: 0 }) : null;
    if (alvo && io) io.observe(alvo);
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  const mostrar = passouHero && !planosVisiveis;

  return (
    <AnimatePresence>
      {mostrar && (
        <motion.div
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-night/90 px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3 backdrop-blur-xl md:hidden"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-medium leading-tight text-cream">
              Chega de ficar calada.
              <span className="block text-xs font-normal text-fog">15 dias de garantia</span>
            </p>
            <a href={links.ctaPrincipal.replace("/", "")} data-clarity-event="barra_ver_planos" className="shrink-0 rounded-full bg-cta px-5 py-3 text-sm font-semibold text-white shadow-cta">
              Ver os planos
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
