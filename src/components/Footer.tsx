import logoAsset from "@/assets/vagner-logo.png.asset.json";
const logo = logoAsset.url;
import { WHATSAPP, PHONE_LABEL, INSTAGRAM } from "@/lib/contact";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export const Footer = () => (
  <footer className="bg-porto-black text-white">
    {/* Filete nas cores do logo */}
    <div className="h-1 w-full bg-gradient-brand" />

    <div className="container px-4 mx-auto py-12 flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="rounded-2xl bg-porto-white p-3">
        <img src={logo} alt="Vagner Piscineiro - Limpeza e Manutenção" className="h-28 w-auto" />
      </div>

      <div className="text-center md:text-right text-sm space-y-2">
        <p className="text-porto-white/85">
          Limpeza e manutenção de piscinas em Hortolândia/SP e região
        </p>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-medium text-white hover:text-porto-gold transition-colors"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp {PHONE_LABEL}
        </a>
        <p>
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="text-porto-white/85 hover:text-porto-gold transition-colors"
          >
            Instagram @vagnerpiscinas
          </a>
        </p>
        <p className="text-xs text-porto-white/60">
          © {new Date().getFullYear()} Vagner Piscineiro. Todos os direitos reservados.
        </p>
      </div>
    </div>

    <div className="border-t border-white/10">
      <p className="container px-4 mx-auto py-4 pb-20 sm:pb-4 text-center text-xs uppercase tracking-[0.18em] text-porto-white/70">
        Sua piscina, nossa paixão
      </p>
    </div>
  </footer>
);
