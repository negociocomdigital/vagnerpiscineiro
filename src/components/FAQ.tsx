import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Quais regiões vocês atendem?", a: "Hortolândia, Campinas, Vinhedo, Paulínia e cidades próximas. Chame no WhatsApp e informe o endereço." },
  { q: "Minha piscina está verde ou turva. Tem solução?", a: "Tem sim. Fazemos a recuperação da água e deixamos a piscina cristalina e pronta para o mergulho." },
  { q: "O que está incluso na limpeza?", a: "Aspiração do fundo, escovação das paredes, limpeza das bordas e da linha d'água, além do ajuste de pH, cloro e alcalinidade." },
  { q: "Vocês atendem casas e comércios?", a: "Sim. Cuidamos de piscinas residenciais e comerciais." },
  { q: "Qual o horário de atendimento?", a: "Segunda a sábado, das 7h às 18h." },
  { q: "Como faço para agendar?", a: "É só chamar no WhatsApp (19) 99275-5698. Respondemos em até 24 horas." },
];

export const FAQ = () => (
  <section id="faq" className="py-24 bg-background">
    <div className="container px-4 mx-auto max-w-3xl">
      <div className="text-center mb-12">
        <span className="eyebrow mb-4">Dúvidas</span>
        <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-extrabold uppercase">
          Perguntas <span className="text-primary">frequentes</span>
        </h2>
      </div>
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`i${i}`} className="rounded-2xl border border-border/70 bg-card px-6">
            <AccordionTrigger className="text-left font-semibold hover:no-underline">{f.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);
