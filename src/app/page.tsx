import { pageMetadata } from '@/lib/seo';
import PagesHome from "./pages/home";

export default function RootPage() {
  return (
    <>
      <PagesHome></PagesHome>
    </>
  );
}

export const metadata = pageMetadata("Printer Rental & Cartridge Refilling in Vadodara", "Printer rental, cartridge refilling, printer AMC and IT equipment in Vadodara. Contact Ashmiti Enterprise for office printing support and bulk supply enquiries.", "/");
