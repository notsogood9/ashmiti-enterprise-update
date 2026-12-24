import { pageMetadata } from '@/lib/seo';
import PagesHome from "./pages/home";

export default function RootPage() {
  return <PagesHome />;
}

export const metadata = pageMetadata(
  "Printer Rental & Toner Refill Vadodara",
  "Printer rental, HP/Canon toner cartridge refilling, printer AMC and IT equipment in Vadodara & GIDC. Request a quotation from Ashmiti Enterprise.",
  "/"
);
