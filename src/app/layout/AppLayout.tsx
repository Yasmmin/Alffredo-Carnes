import { ReactNode } from "react";
import { Phone } from "lucide-react";
import { Toaster } from "@/shared/components/ui/sonner";
import { CONTACT_INFO } from "@/shared/constants/navigation";
import { whatsapp } from "@/shared/utils/whatsapp";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { MobileBottomNav } from "./MobileBottomNav";

interface AppLayoutProps {
  cartCount: number;
  children: ReactNode;
}

export function AppLayout({ cartCount, children }: AppLayoutProps) {
  return (
    <>
      <Header cartCount={cartCount} />
      {children}
      <Footer />
      <MobileBottomNav cartCount={cartCount} />
      <a
        className="floating-whatsapp"
        href={whatsapp(
          CONTACT_INFO.whatsappOrdersRaw,
          "Olá! Gostaria de atendimento da ALFFREDO."
        )}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar com a ALFFREDO pelo WhatsApp"
      >
        <Phone size={23} />
      </a>
      <Toaster position="top-center" richColors />
    </>
  );
}

