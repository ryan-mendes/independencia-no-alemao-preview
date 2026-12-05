"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CHAVE_CONSENTIMENTO, CLARITY_ID, EVENTO_PREFERENCIAS, eventoClarity } from "@/lib/clarity";
import { legais } from "@/lib/site";

type Escolha = "sim" | "nao" | null;

/**
 * Carrega o Microsoft Clarity só depois do "Aceitar" (público na Alemanha: DSGVO).
 * Também envia ao Clarity um evento para todo clique em elementos com data-clarity-event.
 */
export default function Clarity() {
  const [escolha, setEscolha] = useState<Escolha>(null);
  const [aviso, setAviso] = useState(false);

  useEffect(() => {
    if (!CLARITY_ID) return;
    const salva = localStorage.getItem(CHAVE_CONSENTIMENTO) as Escolha;
    setEscolha(salva);
    setAviso(salva === null);

    const reabrir = () => setAviso(true);
    const clique = (e: MouseEvent) => {
      const alvo = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-clarity-event]");
      if (alvo?.dataset.clarityEvent) eventoClarity(alvo.dataset.clarityEvent);
    };
    window.addEventListener(EVENTO_PREFERENCIAS, reabrir);
    document.addEventListener("click", clique, { capture: true });
    return () => {
      window.removeEventListener(EVENTO_PREFERENCIAS, reabrir);
      document.removeEventListener("click", clique, { capture: true });
    };
  }, []);

  if (!CLARITY_ID) return null;

  const decidir = (valor: "sim" | "nao") => {
    localStorage.setItem(CHAVE_CONSENTIMENTO, valor);
    // Se o Clarity já estava rodando e a pessoa recusou agora, avisa para parar de gravar.
    if (valor === "nao" && typeof window.clarity === "function") {
      window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
    }
    setEscolha(valor);
    setAviso(false);
  };

  return (
    <>
      {escolha === "sim" && (
        <Script id="ms-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(CLARITY_ID)});
window.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"granted"});`}
        </Script>
      )}

      <AnimatePresence>
        {aviso && (
          <motion.div
            role="dialog"
            aria-live="polite"
            aria-label="Preferências de cookies"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-4 left-4 right-4 z-[70] max-w-md rounded-2xl border-2 border-gold bg-cream p-5 text-sm text-ink-2 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.7)] sm:right-auto"
          >
            <p className="mb-2 text-base font-semibold text-ink">Você aceita cookies de análise?</p>
            <p className="leading-relaxed">
              Usamos o Microsoft Clarity para ver como o site é usado (cliques e rolagem) e deixar a página melhor. Ele só liga se você aceitar.{" "}
              <a href={legais[0].href} className="font-medium text-ink underline underline-offset-2 hover:text-red">
                Política de privacidade
              </a>
            </p>
            <div className="mt-4 flex gap-3">
              <button type="button" onClick={() => decidir("sim")} className="flex-1 rounded-full bg-cta px-4 py-2.5 font-semibold text-white transition hover:bg-cta-strong">
                Aceitar
              </button>
              <button type="button" onClick={() => decidir("nao")} className="flex-1 rounded-full border border-ink/25 px-4 py-2.5 font-semibold text-ink transition hover:border-ink/50">
                Recusar
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
