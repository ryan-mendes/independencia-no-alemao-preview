"use client";

import { CLARITY_ID, EVENTO_PREFERENCIAS } from "@/lib/clarity";

/** Link do rodapé que reabre o aviso de cookies (só existe quando o Clarity está configurado). */
export default function PreferenciasCookies() {
  if (!CLARITY_ID) return null;
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(EVENTO_PREFERENCIAS))} className="text-left text-fog transition hover:text-cream">
      Preferências de cookies
    </button>
  );
}
