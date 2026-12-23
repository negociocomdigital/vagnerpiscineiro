import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import limpeza from "@/assets/piscina-limpeza.jpg.asset.json";
import tratamento from "@/assets/piscina-tratamento.jpg.asset.json";
import manutencao from "@/assets/piscina-manutencao.jpg.asset.json";

const services = [
  {
    title: "Limpeza Completa",
    image: limpeza.url,
    description: "Limpeza profunda de paredes, fundo e bordas para uma piscina impecável.",
    items: ["Aspiração do fundo", "Escovação das paredes", "Limpeza da linha d'água", "Limpeza das bordas"],
  },
  {
    title: "Tratamento da Água",
    image: tratamento.url,
    description: "pH, cloro e alcalinidade no ponto certo para uma água cristalina e segura.",
    items: ["Teste de pH", "Aplicação de cloro", "Correção de alcalinidade", "Recuperação de água verde ou turva"],
  },
  {
    title: "Manutenção Preventiva",
    image: manutencao.url,
    description: "Cuidado com os equipamentos para evitar problemas e gastos no futuro.",
    items: ["Limpeza de filtros", "Verificação de bombas", "Inspeção geral", "Manutenção regular"],
  },
];

export const Services = () => (
  <section id="servicos" className="relative py-24 bg-secondary texture-soft">
    <div className="container px-4 mx-auto">
      <div className="max-w-2xl mb-14">
        <span className="eyebrow mb-4">Nossos serviços</span>
        <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-extrabold uppercase mb-4">
          Sua piscina sempre <span className="text-primary">perfeita</span>
        </h2>
        <p className="text-lg text-muted-foreground">
          Soluções completas de limpeza, tratamento e manutenção para casas e comércios.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((s) => (
          <Card key={s.title} className="hover-lift overflow-hidden border border-border/70 bg-card hover:border-primary/40 hover:shadow-elegant">
            <img src={s.image} alt={s.title} loading="lazy" width={1024} height={768} className="h-48 w-full object-cover" />
            <CardHeader>
              <CardTitle className="text-xl font-display font-extrabold uppercase">{s.title}</CardTitle>
              <CardDescription>{s.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start">
                    <span className="mt-[0.45rem] mr-3 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);
