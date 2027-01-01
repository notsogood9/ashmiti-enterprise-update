import { pageMetadata } from '@/lib/seo';
import PagesHome from "./pages/home";

export default function RootPage() {
  return <PagesHome />;
}

export const metadata = pageMetadata(
  "Printer Rental & Toner Refilling in Vadodara",
  "Recycle toner cartridges in Vadodara with Ashmiti Enterprise. Ask about HP and Canon cartridge refilling, printer rental, on-site repair and AMC.",
  "/"
);
