import "./home.css";
import type { CompanyInfo, Service } from "@/types";
import { unbounded, manrope } from "./fonts";
import FxNav from "./FxNav";
import FxEffects from "./FxEffects";
import { FxFooter, WhatsAppFab } from "./Sections";

/**
 * The dark .fx page frame shared by every page in the futuristic look:
 * fonts, nav, footer, WhatsApp button and the scroll/tilt effects.
 */
export default function FxShell({
  company,
  services,
  whatsappHref,
  children,
}: {
  company: CompanyInfo;
  services: Service[];
  whatsappHref: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`fx ${unbounded.variable} ${manrope.variable}`}>
      <FxNav />
      <main>{children}</main>
      <FxFooter company={company} services={services} whatsappHref={whatsappHref} />
      <WhatsAppFab href={whatsappHref} />
      <FxEffects />
    </div>
  );
}

export function whatsappLink(company: Pick<CompanyInfo, "phoneRaw">, message: string): string {
  return `https://wa.me/${company.phoneRaw.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
