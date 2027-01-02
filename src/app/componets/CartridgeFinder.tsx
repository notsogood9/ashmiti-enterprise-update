'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { Search } from 'lucide-react';
import { whatsappHref } from '@/lib/business';
import { brands, findSupplies } from '@/lib/cartridges';
import ProductImage from './ProductImage';
import type { ProductSelection } from './ProductEnquiryModal';

const Enquiry = dynamic(() => import('./ProductEnquiryModal'), { ssr: false });

// Indicative figures already shown in the service page compatibility table.
const details: Record<string, string> = {
  Q2612A: 'Approx. 2,000 pages at 5% coverage · Refill from ₹400 · Compatible from ₹600',
  CC388A: 'Approx. 1,200–1,500 pages · Refill from ₹400 · Compatible from ₹600',
  'CRG-337': 'Approx. 2,400 pages · Refill from ₹400 · Compatible from ₹650',
  'TN-2365': 'Approx. 2,600 pages · Refill from ₹400 · Compatible from ₹650',
  'Cartridge 925': 'Approx. 1,500 pages · Refill from ₹400 · Compatible from ₹600',
  'CRG-303': 'Approx. 2,000 pages · Refill from ₹400 · Compatible from ₹600',
};

export default function CartridgeFinder({ defaultMode: _defaultMode = 'both' }: { defaultMode?: 'both' | 'printer' | 'cartridge' }) {
  void _defaultMode;
  const mode = 'both';
  const [query, setQuery] = useState('');
  const [brand, setBrand] = useState('');
  const [selection, setSelection] = useState<ProductSelection | null>(null);
  const [limit, setLimit] = useState(5);
  const active = Boolean(query.trim() || brand);
  const results = findSupplies(query, brand, mode);
  const suggestions = results[0]?.suggestion
    ? [...new Set(results.flatMap(({item, models}) => models.length ? models.map(m => item.brand + ' ' + m) : [item.brand + ' ' + item.sku]))]
    : [];
  const request = brand && !query.trim().toLowerCase().startsWith(brand.toLowerCase())
    ? (brand + ' ' + query.trim()).trim()
    : query.trim();
  const options = results.flatMap(({item, models}) => [
    item.brand + ' ' + item.code,
    item.brand + ' ' + item.sku,
    ...models.map(model => item.brand + ' ' + model),
  ]);
  function lookup(value: string, nextBrand: string) {
    setQuery(value);
    setBrand(nextBrand);
    setLimit(5);
  }
  const prompt = 'Printer model or cartridge no.';
  const examples = ['HP 12A', 'Canon MF244dw', 'Brother TN-2365'];
  const control = 'search-pill-box min-h-11 min-w-0 w-full rounded-[9999px] border border-gray-300/80 bg-transparent px-4 text-base text-gray-950 shadow-[0_2px_10px_-3px_rgba(15,23,42,0.12)] transition focus:border-emerald-600/70 focus:ring-2 focus:ring-emerald-600/15 focus:outline-none';
  return (
    <section id="cartridge-finder" aria-label="Printer and cartridge finder" className="scroll-mt-24">
      <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-transparent">
        <div className="p-3 sm:p-4">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[11rem_minmax(0,1fr)] md:grid-cols-[12rem_minmax(0,1fr)] md:gap-3.5">
            <select className={control} aria-label="Filter by brand" value={brand} onChange={e => lookup(query, e.target.value)}>
              <option value="">All brands</option>
              {brands.map(b => <option key={b}>{b}</option>)}
            </select>
            <div className="relative min-w-0">
              <Search className="pointer-events-none absolute top-3 left-4 size-5 text-gray-500" aria-hidden="true" />
              <input type="search" aria-label={prompt} list="printer-suggestions" autoComplete="off"
                placeholder={prompt} maxLength={80} value={query}
                onChange={e => lookup(e.target.value, brand)} className={control + ' pl-11! max-sm:placeholder:text-sm'} />
              <datalist id="printer-suggestions">
                {[...new Set(active ? options : examples)].slice(0,24).map(value => <option key={value} value={value} />)}
              </datalist>
            </div>
          </div>
          {active && (
            <div className="mt-2 flex flex-wrap items-center gap-x-4 text-sm text-emerald-800">
              {examples.map(example => (
                <button type="button" key={example} className="min-h-10 underline underline-offset-4 hover:text-emerald-950" onClick={() => lookup(example, '')}>{example}</button>
              ))}
              <button type="button" className="min-h-10 font-semibold text-gray-700 hover:text-gray-950" onClick={() => lookup('', '')}>Reset</button>
            </div>
          )}
        </div>
        {active && (
          <div className="border-t border-gray-200/80 bg-white p-5 sm:p-7">
            {suggestions.length ? (
              <div>
                <p role="status" className="font-semibold">No exact match. Did you mean one of these?</p>
                <p className="mt-1 text-sm text-gray-600">Check the label and select a model to see compatibility.</p>
                {suggestions.map(value => <button key={value} type="button" className="mr-2 mt-3 rounded-full border border-emerald-800 px-3.5 py-2 font-semibold text-emerald-900" onClick={() => lookup(value, brand)}>{value}</button>)}
              </div>
            ) : <>
            <p role="status" className="font-semibold">{results.length ? `${results.length} ${results.length === 1 ? 'match' : 'matches'}` : 'No match found. Check the brand and model suffix, or ask us to identify it.'}</p>
            {results.length > 0 && <p className="mt-1 text-sm text-gray-600">Partial numbers can match several products. Select the full printer model or cartridge code. Confirm your exact model, region and chip before ordering. Prices exclude GST.</p>}
            {results.slice(0, limit).map(({item, models}) => {
              const label = item.brand + ' ' + item.code;
              const message = `Please check ${label} (${item.sku}) for my search: ${request}. Please confirm fit, price and availability.`;
              return (
                <article key={item.sku} className="mt-4 grid gap-4 border-t border-gray-200 pt-4 sm:grid-cols-[9rem_1fr]">
                  <ProductImage compact src={item.image} alt={label} />
                  <div className="min-w-0">
                    <h3 className="font-semibold">
                      <button type="button" className="text-left underline underline-offset-4" onClick={() => lookup(item.sku, item.brand)}>{label} · {item.sku}</button>
                    </h3>
                    <p className="my-2 text-sm text-gray-700">{item.type} · {details[item.sku] || 'Ask for current pricing and yield'}</p>
                    {models.length > 0 && (
                      <div className="mt-2.5">
                        <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                          Compatible with the Printers
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {models.map(m => <button type="button" key={m} className="rounded-full border border-gray-300 px-3.5 py-1.5 text-sm hover:border-emerald-700" onClick={() => lookup(m, item.brand)}>{m}</button>)}
                        </div>
                      </div>
                    )}
                    <div className="mt-3 flex flex-wrap gap-3 text-sm font-semibold">
                      <a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-emerald-800 px-4 py-3 text-white">Check on WhatsApp</a>
                      <button type="button" className="underline" onClick={() => setSelection({productName: label + ' ' + item.sku, printerModel: request})}>Request a quote</button>
                    </div>
                  </div>
                </article>
              );
            })}
            {results.length > limit && <button type="button" onClick={() => setLimit(limit + 5)} className="mt-4 min-h-11 font-semibold underline">Show more matches</button>}
            </>}
          </div>
        )}
        {active && <div className="flex flex-wrap gap-x-5 border-t border-gray-200 px-5 text-sm sm:px-7">
          <button type="button" className="min-h-12 text-left font-semibold underline" onClick={() => setSelection({title:'Identify my cartridge', productName:'Cartridge identification', printerModel:request})}>Help me identify my cartridge</button>
          <a className="inline-flex min-h-12 items-center text-emerald-800 underline" target="_blank" rel="noopener noreferrer" href={whatsappHref(`Please help identify the right cartridge${request ? ' for ' + request : ''}. I can share a photo of the model label.`)}>Ask on WhatsApp</a>
        </div>}
      </div>
      {selection && <Enquiry open onClose={() => setSelection(null)} product={selection} />}
    </section>
  );
}
