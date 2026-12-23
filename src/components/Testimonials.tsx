import { Star } from "lucide-react";
import antesVerde from "@/assets/antes-verde.jpg.asset.json";
import depoisAzul from "@/assets/depois-azul.jpg.asset.json";
import antesFibra from "@/assets/antes-fibra.jpg.asset.json";
import depoisFibra from "@/assets/depois-fibra.jpg.asset.json";

const photos = [
  { src: antesVerde.url, alt: "Piscina com água verde antes da limpeza", tag: "Antes" },
  { src: depoisAzul.url, alt: "A mesma piscina com água azul e cristalina depois da limpeza", tag: "Depois" },
  { src: antesFibra.url, alt: "Piscina de fibra suja antes da limpeza", tag: "Antes" },
  { src: depoisFibra.url, alt: "Piscina de fibra limpa e cheia depois do serviço", tag: "Depois" },
];

const reviews = [
  { name: "Brendha Oliveira", text: "Muito obrigada por manter a piscina top nas manutenções!" },
  { name: "Daniel Rodrigues", text: "Ótimo profissional, serviço impecável." },
  { name: "Isabel Silva", text: "Super recomendo, trabalho impecável." },
];

export const Testimonials = () => (
  <section id="qualidade" className="py-24 bg-secondary">
    <div className="container px-4 mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="eyebrow mb-4">Nossos trabalhos</span>
        <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-extrabold uppercase mb-4">
          Antes e <span className="text-primary">depois</span>
        </h2>
        <p className="text-lg text-muted-foreground">Nota 5,0 no Google, com 28 avaliações. Veja o que nossos clientes dizem.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {photos.map((p) => (
          <figure key={p.alt} className="hover-lift relative overflow-hidden rounded-2xl shadow-card">
            <img src={p.src} alt={p.alt} loading="lazy" className="aspect-square w-full object-cover" />
            <figcaption
              className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                p.tag === "Depois" ? "bg-primary text-primary-foreground" : "bg-porto-black/80 text-porto-white"
              }`}
            >
              {p.tag}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((r) => (
          <div key={r.name} className="hover-lift rounded-2xl border border-border/70 bg-card p-6 shadow-card">
            <div className="flex gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-star text-star" />
              ))}
            </div>
            <p className="text-muted-foreground mb-4">"{r.text}"</p>
            <p className="font-semibold">{r.name}</p>
            <p className="text-xs text-muted-foreground">Avaliação no Google</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
