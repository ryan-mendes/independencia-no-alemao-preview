import HeroVendas from "@/components/vendas/HeroVendas";
import Cenas from "@/components/vendas/Cenas";
import AoVivo from "@/components/vendas/AoVivo";
import MetodoTeaser from "@/components/vendas/MetodoTeaser";
import ProvasTeaser from "@/components/vendas/ProvasTeaser";
import PlanosVendas from "@/components/vendas/PlanosVendas";
import Fechamento from "@/components/vendas/Fechamento";
import BarraCta from "@/components/vendas/BarraCta";
import Faq from "@/components/home/Faq";
import { faqVendas } from "@/lib/vendas";

// Home = página de venda enxuta. Cada assunto longo (método, curso, depoimentos,
// Raville, perguntas, comparação de preço) tem a sua própria página.
export default function Home() {
  return (
    <main>
      <HeroVendas />
      <Cenas />
      <AoVivo />
      <MetodoTeaser />
      <ProvasTeaser />
      <PlanosVendas />
      <Faq itens={faqVendas.slice(0, 5)} titulo="Antes de decidir" verTodas />
      <Fechamento />
      <BarraCta />
    </main>
  );
}
