import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WHATSAPP } from "@/lib/contact";
import fotoAsset from "@/assets/piscina-sobre.jpg.asset.json";
const operador = fotoAsset.url;

export const About = () => (
  <section id="sobre" className="py-24 bg-background">
    <div className="container px-4 mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-12 items-center">
        <div>
          <span className="eyebrow mb-4">Quem somos</span>
          <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-extrabold uppercase mb-6">
            Sua piscina, <span className="text-primary">nossa paixão</span>
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              O <strong className="text-foreground">Vagner Piscineiro</strong> é especialista em limpeza, tratamento e manutenção de piscinas residenciais e comerciais. Estamos em <strong className="text-foreground">Hortolândia/SP</strong> e atendemos Campinas e cidades próximas.
            </p>
            <p>
              Piscina limpa é saúde e segurança para a família: evita algas, bactérias, manchas no revestimento e danos aos equipamentos. Sua água está verde ou turva? A gente recupera.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 my-8">
            {[["5,0", "nota no Google"], ["28", "avaliações"], ["24h", "para responder"]].map(([a, b]) => (
              <div key={a} className="rounded-2xl border border-porto-black/10 bg-accent p-4 text-center">
                <div className="text-xl font-display font-extrabold uppercase text-porto-black">{a}</div>
                <div className="text-xs text-porto-black/60">{b}</div>
              </div>
            ))}
          </div>
          <Button size="lg" className="rounded-full bg-gradient-primary shadow-elegant px-8" asChild>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="mr-2 h-5 w-5" /> Agendar limpeza
            </a>
          </Button>
        </div>
        <img
          src={operador}
          alt="Piscina com água azul e cristalina após a limpeza do Vagner Piscineiro"
          loading="lazy"
          className="w-full max-w-xl mx-auto rounded-3xl shadow-elegant object-cover aspect-square"
        />
      </div>
    </div>
  </section>
);
