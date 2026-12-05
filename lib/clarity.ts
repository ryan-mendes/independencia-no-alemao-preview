// Microsoft Clarity (mapas de calor e gravações de sessão).
// Liga sozinho quando NEXT_PUBLIC_CLARITY_ID existe no build; sem ele, nada é carregado.

export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID ?? "";

/** Chave do localStorage com a escolha do visitante ("sim" | "nao"). */
export const CHAVE_CONSENTIMENTO = "ina-consentimento-analytics";

/** Evento de janela que reabre o aviso (link "Preferências de cookies" no rodapé). */
export const EVENTO_PREFERENCIAS = "ina:preferencias-cookies";

type ClarityFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    clarity?: ClarityFn;
  }
}

/** Envia um evento personalizado (aparece em Filtros > Eventos personalizados no Clarity). */
export function eventoClarity(nome: string) {
  if (typeof window !== "undefined" && typeof window.clarity === "function") window.clarity("event", nome);
}
