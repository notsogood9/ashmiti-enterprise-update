export type Cartridge = {code: string; sku: string; type: string; image?: string; models: string[]; availability?: 'in-stock' | 'out-of-stock' | 'unknown'};
export const cartridgeCatalog: {brand: string; items: Cartridge[]}[] = [
  {
    brand: 'HP',
    items: [
      {
        code: '12A',
        sku: 'Q2612A',
        type: 'Compatible Cartridge',
        image: '/cartdige/HP 12A.webp',
        models: ['LaserJet 1010', 'LaserJet 1012', 'LaserJet 1015', 'LaserJet 1018', 'LaserJet 1020', 'LaserJet 1020 Plus', 'LaserJet 1022', 'LaserJet 3050', 'LaserJet 3052', 'LaserJet 3055', 'LaserJet M1005 MFP']
      },
      {
        code: '88A',
        sku: 'CC388A',
        type: 'Compatible Cartridge',
        image: '/cartdige/88A.webp',
        models: ['LaserJet P1007', 'LaserJet P1008', 'LaserJet Pro P1106', 'LaserJet Pro P1108', 'LaserJet Pro P1108 Plus', 'LaserJet Pro M1213nf', 'LaserJet Pro M1216', 'LaserJet Pro M1218', 'LaserJet Pro M1136 MFP', 'LaserJet Pro MFP M126nw', 'LaserJet Pro MFP M128fn', 'LaserJet Pro MFP M128nw']
      },
      {
        code: '28A',
        sku: 'CF228A',
        type: 'Compatible Cartridge',
        image: undefined,
        models: ['LaserJet Pro M402', 'LaserJet Pro M426']
      },
      {
        code: '137A',
        sku: 'W1370A',
        type: 'Compatible Cartridge',
        image: undefined,
        models: ['LaserJet MFP M233sdw']
      },
      {
        code: '77A',
        sku: 'CF277A',
        type: 'Compatible Cartridge',
        image: '/cartdige/77A.webp',
        models: ['LaserJet Pro M404', 'LaserJet Pro M404dn', 'LaserJet Pro M428', 'LaserJet Pro M429fdw']
      },
      {
        code: '152A',
        sku: 'W1520A',
        type: 'Compatible Cartridge',
        image: undefined,
        models: ['LaserJet Pro 4003', 'LaserJet Pro MFP 4103']
      },
      {
        code: '05A',
        sku: 'CE505A',
        type: 'Compatible Cartridge',
        image: '/cartdige/05A-1.webp',
        models: ['LaserJet P2035', 'LaserJet P2055', 'LaserJet P2055dn']
      },
      {
        code: '80A',
        sku: 'CF280A',
        type: 'Compatible Cartridge',
        image: '/cartdige/80A.webp',
        models: ['LaserJet Pro 400 M401', 'LaserJet Pro 400 M401dn', 'LaserJet Pro 400 M425', 'LaserJet Pro 400 M425dn']
      },
      {
        code: '49A',
        sku: 'Q5949A',
        type: 'Compatible Cartridge',
        image: '/cartdige/49A.webp',
        models: ['LaserJet 1160', 'LaserJet 1320', 'LaserJet 3390', 'LaserJet 3392']
      },
      {
        code: '53A',
        sku: 'Q7553A',
        type: 'Compatible Cartridge',
        image: '/cartdige/53A.webp',
        models: ['LaserJet P2014', 'LaserJet P2015', 'LaserJet M2727 MFP']
      },
      {
        code: '78A',
        sku: 'CE278A',
        type: 'Compatible Cartridge',
        image: '/cartdige/78A.webp',
        models: ['LaserJet Pro P1566', 'LaserJet Pro P1606dn', 'LaserJet Pro M1536dnf']
      },
      {
        code: '166A',
        sku: 'W1660A',
        type: 'Compatible Cartridge',
        image: undefined,
        models: ['Laser MFP 1136w', 'Laser MFP 1188w']
      },
      {
        code: '83A',
        sku: 'CF283A',
        type: 'Compatible Cartridge',
        image: '/cartdige/83A.webp',
        models: ['LaserJet Pro M125a', 'LaserJet Pro M127fn', 'LaserJet Pro M202dw', 'LaserJet Pro M226dn']
      },
      {
        code: '87A',
        sku: 'CF287A',
        type: 'Compatible Cartridge',
        image: '/cartdige/87A-1.webp',
        models: ['LaserJet Enterprise M506', 'LaserJet Enterprise M527']
      },
      {
        code: '201A Black',
        sku: 'CF400A',
        type: 'Compatible Cartridge',
        image: undefined,
        models: ['Color LaserJet Pro M252', 'Color LaserJet Pro M277']
      },
      {
        code: '201A Cyan',
        sku: 'CF401A',
        type: 'Compatible Cartridge',
        image: undefined,
        models: ['Color LaserJet Pro M252', 'Color LaserJet Pro M277']
      },
      {
        code: '201A Yellow',
        sku: 'CF402A',
        type: 'Compatible Cartridge',
        image: undefined,
        models: ['Color LaserJet Pro M252', 'Color LaserJet Pro M277']
      },
      {
        code: '201A Magenta',
        sku: 'CF403A',
        type: 'Compatible Cartridge',
        image: undefined,
        models: ['Color LaserJet Pro M252', 'Color LaserJet Pro M277']
      },
      {
        code: '501A',
        sku: 'Q6470A',
        type: 'Compatible Cartridge',
        image: undefined,
        models: ['Color LaserJet 3600', 'Color LaserJet 3800', 'Color LaserJet CP3505']
      },
      {
        code: '502A Cyan',
        sku: 'Q6471A',
        type: 'Compatible Cartridge',
        image: undefined,
        models: ['Color LaserJet 3600']
      },
      {
        code: '502A Magenta',
        sku: 'Q6473A',
        type: 'Compatible Cartridge',
        image: undefined,
        models: ['Color LaserJet 3600']
      },
      {
        code: '502A Yellow',
        sku: 'Q6472A',
        type: 'Compatible Cartridge',
        image: undefined,
        models: ['Color LaserJet 3600']
      },
      {
        code: '30A',
        sku: 'CF230A',
        type: 'Compatible Cartridge',
        image: '/cartdige/30A.webp',
        models: ['LaserJet Pro M203', 'LaserJet Pro M227']
      },
      {
        code: '32A',
        sku: 'CF232A',
        type: 'Drum Unit',
        image: undefined,
        models: ['LaserJet Pro M203', 'LaserJet Pro M227']
      }
    ]
  },
  {
    brand: 'Canon',
    items: [
      { code: '303', sku: 'CRG-303', type: 'Compatible Cartridge', models: ['LBP2900', 'LBP2900B', 'LBP3000'] },
      { code: '337', sku: 'CRG-337', type: 'Compatible Cartridge', models: ['imageCLASS MF232w', 'imageCLASS MF235', 'imageCLASS MF244dw', 'imageCLASS MF246dn', 'imageCLASS MF249dw', 'imageCLASS LBP151dw'] },
      { code: '326', sku: 'CRG-326', type: 'Compatible Cartridge', models: ['LBP6200d', 'LBP6230dn'] },
      { code: '328', sku: 'CRG-328', type: 'Compatible Cartridge', models: ['imageCLASS MF4412', 'imageCLASS MF4450', 'imageCLASS MF4720w', 'imageCLASS MF4820d'] },
      {
        code: '925',
        sku: 'Cartridge 925',
        type: 'Compatible Cartridge',
        image: '/cartdige/925-1.webp',
        models: ['LBP 6000', 'LBP 6020', 'LBP 6030', 'LBP 6030w', 'LBP 6018B', 'imageCLASS MF3010']
      },
      {
        code: '071',
        sku: 'Cartridge 071',
        type: 'Compatible Cartridge',
        image: '/cartdige/71.webp',
        models: ['imageCLASS MF272dw', 'imageCLASS MF274dw']
      }
    ]
  },
  {
    brand: 'Brother',
    items: [
      { code: 'B021', sku: 'TN-B021', type: 'Compatible Cartridge', models: ["DCP-B7500D","DCP-B7535DW","DCP-B7600DB","DCP-B7620DWB","DCP-B7640DWB","HL-B2000D","HL-B2080DW","HL-B2100DB","HL-B2180DWB","MFC-B7715DW","MFC-B7810DWB"] },
      { code: '2280', sku: 'TN-2280', type: 'Compatible Cartridge', models: ['HL-2240D', 'HL-2270DW', 'DCP-7065DN', 'MFC-7360', 'MFC-7860DW'] },
      {
        code: '2365',
        sku: 'TN-2365',
        type: 'Compatible Cartridge',
        image: '/cartdige/2365.webp',
        models: ['DCP-L2520D', 'DCP-L2541DW', 'HL-L2321D', 'HL-L2361DN', 'HL-L2366DW', 'MFC-L2701D', 'MFC-L2701DW']
      },
      {
        code: '2570',
        sku: 'TN-2570',
        type: 'Compatible Cartridge',
        image: undefined,
        models: ['DCP-L2640DW', 'HL-L2440DW']
      }
    ]
  },
  {
    brand: 'Samsung',
    items: [
      {
        code: '101',
        sku: 'MLT-D101S',
        type: 'Compatible Cartridge',
        image: '/cartdige/101.webp',
        models: ['ML-2161', 'SCX-3401']
      },
      {
        code: '111',
        sku: 'MLT-D111S',
        type: 'Compatible Cartridge',
        image: undefined,
        models: ['Xpress M2020', 'Xpress M2070 series']
      },
      {
        code: '205',
        sku: 'MLT-D205S',
        type: 'Compatible Cartridge',
        image: '/cartdige/205.webp',
        models: ['ML-3310', 'ML-3710', 'SCX-4833', 'SCX-5637']
      },
      {
        code: '203',
        sku: 'MLT-D203S',
        type: 'Compatible Cartridge',
        image: undefined,
        models: ['ProXpress M3320', 'ProXpress M3370', 'ProXpress M3820', 'ProXpress M3870']
      }
    ]
  }
];

export const brands = cartridgeCatalog.map(group => group.brand);
// Finder references only. These models do not imply local stock.
const references: (Cartridge & {brand: string})[] = [
  { brand: 'HP', code: '680', sku: 'F6V27AA', type: 'Black ink cartridge', models: ["DeskJet Ink Advantage 3636","DeskJet Ink Advantage 2138","DeskJet Ink Advantage 5276","DeskJet Ink Advantage 3777","DeskJet Ink Advantage 3776","DeskJet Ink Advantage 3775","DeskJet Ink Advantage 2677","DeskJet Ink Advantage 2676","DeskJet Ink Advantage 2675","DeskJet Ink Advantage 2135"] },
  ...[
    { codes: ["2570XL","2570XXL"], models: 'DCP-L2605DW DCP-L2640DW DCP-L2680DW HL-L2400D HL-L2440DW HL-L2460DN HL-L2460DW'.split(' ') },
    { codes: ["3478","3428"], models: 'DCP-L5600DN HL-L5000D HL-L5100DN HL-L6200DW MFC-L5900DW'.split(' ') },
    { codes: ["3290","3250"], models: 'HL-5340D HL-5350DN MFC-8370DN MFC-8880DN'.split(' ') },
    { codes: ["3608","3608XL"], models: 'DCP-L5510DN DCP-L5660DN HL-L5210DN HL-L5210DW MFC-L5915DW'.split(' ') },
    { codes: ["263BK","263C","263M","263Y","267BK","267C","267M","267Y"], models: 'DCP-L3551CDW HL-L3270CDW MFC-L3735CDN'.split(' ') },
    { codes: ["2465"], models: 'DCP-L2531DW HL-L2351DW'.split(' ') },
    { codes: ["1020"], models: 'DCP-1601 HL-1201 MFC-1911NW'.split(' ') },
    { codes: ["2260"], models: 'DCP-7060D DCP-7065DN HL-2240D HL-2250DN MFC-7360 MFC-7860DW'.split(' ') },
    { codes: ["240BK","240C"], models: 'DCP-9010CN HL-3040CN HL-3070CW MFC-9120CN'.split(' ') },
    { codes: ["269BK","269C","269M","269Y"], models: 'DCP-L3560CDW HL-L3220CDW HL-L3280CDW MFC-L3760CDW'.split(' ') },
    { codes: ["2060"], models: 'DCP-7055 HL-2130'.split(' ') },
    { codes: ["3030","3060"], models: 'MFC-8220'.split(' ') },
  ].flatMap(({codes, models}) => codes.map(code => ({
    brand: 'Brother', code, sku: 'TN-' + code, type: 'Toner cartridge', models
  })))
];
const rows = cartridgeCatalog.flatMap(group => group.items.map(item => ({ ...item, brand: group.brand }))).concat(references);
const compact = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const simplify = (s: string) => compact(s.replace(/laserjet|imageclass|cartridge|printer|toner|series|mfp|xpress|\bpro\b/gi, ''));

export function findSupplies(query: string, brand: string, mode: string) {
  const prefix = brands.find(b => compact(query).startsWith(compact(b)));
  const term = prefix ? query.trim().slice(prefix.length).trim() : query;
  const key = simplify(term) || compact(term);
  if (!key && (term.trim() || (!prefix && !brand))) return [];
  const direct = rows.flatMap(item => {
    if ((brand && brand !== item.brand) || (prefix && prefix !== item.brand)) return [];
    const codes = [item.code, item.sku, ...(item.brand === 'Canon' ? ['CRG' + item.code, 'Cartridge' + item.code] : [])].map(compact);
    const hit = mode !== 'printer' && codes.some(code => code.includes(key));
    const models = mode === 'cartridge' ? [] : item.models.filter(model =>
      simplify(model).includes(key) || compact(model).includes(compact(term)));
    if (!hit && !models.length) return [];
    const exact = (hit && codes.includes(key)) || models.some(m => simplify(m) === key);
    return [{ item, models: hit ? item.models : models, exact, suggestion: false }];
  }).sort((a, b) => Number(b.exact) - Number(a.exact));

  if (/^\d{3}$/.test(key) && direct.some(row => row.exact)) return direct.filter(row => row.exact);
  if (direct.length || !key) return direct;

  // Never turn a suffix or a mistyped code into a confirmed fit.
  const number = key.match(/(\d{4})[a-z]*$/)?.[1];
  const possibleCode = key.match(/^(?:crg)?(\d{3})a$/)?.[1];
  return rows.flatMap(item => {
    if ((brand && brand !== item.brand) || (prefix && prefix !== item.brand)) return [];
    const code = mode !== 'printer' && possibleCode === item.code;
    const models = number && mode !== 'cartridge'
      ? item.models.filter(model => simplify(model).match(/\d+/g)?.some(n => n.endsWith(number)))
      : [];
    return code || models.length ? [{item, models, exact: false, suggestion: true}] : [];
  });
}
