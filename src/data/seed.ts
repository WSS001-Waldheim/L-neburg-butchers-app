import { FARM_PLACE } from './place';
import type { CarcassBatch, Order, Product } from './types';

export const BATCHES: CarcassBatch[] = [
  {
    id: 'batch-ox-214',
    earTag: 'ODB-214',
    carcassNumber: 'LC-2026-0142',
    qrCode: 'LC-2026-0142',
    breed: 'Drakensberg',
    bornAt: '2023-04-12',
    raisedAt: FARM_PLACE,
    finishedAt: '2026-09-28',
    processedAt: '2026-10-02',
    story:
      'Born on Ouderdom under the Drakensberg foothills. Raised on our own pastures by the Lüneburg family — the same land and the same standards since 1946. Finished slowly for yellow fat and marbling that hold up in vacuum skin pack.',
    butchersNote:
      'Carcass LC-2026-0142 was broken by father and brother Ruben. Ear tag ODB-214 linked in Cleaver. Packs from this carcass carry one shared QR for the batch story.',
  },
  {
    id: 'batch-ox-198',
    earTag: 'ODB-198',
    carcassNumber: 'LC-2026-0118',
    qrCode: 'LC-2026-0118',
    breed: 'Drakensberg',
    bornAt: '2023-02-03',
    raisedAt: FARM_PLACE,
    finishedAt: '2026-08-15',
    processedAt: '2026-08-19',
    story:
      'A quiet animal with strong frame — typical of our Drakensberg line. Grazed the same camps as his sire. We wait for the fat colour and size we want before we cut.',
    butchersNote:
      'Used after the steaks are cut. Traceability still runs ear tag → carcass → pack QR.',
  },
];

const PACK: Pick<Product, 'unitLabel' | 'weightGrams' | 'stockLevel' | 'lowStockThreshold' | 'nextArrivalAt' | 'carcassBatchId'> = {
  unitLabel: '1 kg pack',
  weightGrams: 1000,
  stockLevel: 10,
  lowStockThreshold: 3,
  nextArrivalAt: '2027-01-15T08:00:00+02:00',
  carcassBatchId: null,
};

export const PRODUCTS: Product[] = [
  {
    id: 'steak-tbone',
    name: 'T-bone',
    section: 'steaks',
    description: 'C-grade T-bone. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
    priceCents: 21000,
    imageHint: 'tbone',
    ...PACK,
  },
  {
    id: 'steak-porterhouse',
    name: 'Porterhouse',
    section: 'steaks',
    description: 'C-grade porterhouse. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
    priceCents: 22000,
    imageHint: 'porterhouse',
    ...PACK,
  },
  {
    id: 'steak-rump',
    name: 'Rump',
    section: 'steaks',
    description: 'C-grade rump. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
    priceCents: 26000,
    imageHint: 'rump',
    ...PACK,
  },
  {
    id: 'steak-ribeye',
    name: 'Ribeye',
    section: 'steaks',
    description: 'C-grade ribeye. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
    priceCents: 29000,
    imageHint: 'ribeye',
    ...PACK,
  },
  {
    id: 'steak-fillet',
    name: 'Fillet',
    section: 'steaks',
    description: 'C-grade fillet. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
    priceCents: 32000,
    imageHint: 'fillet',
    ...PACK,
  },
  {
    id: 'steak-club',
    name: 'Club steak',
    section: 'steaks',
    description: 'C-grade club steak. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
    priceCents: 18000,
    imageHint: 'club',
    ...PACK,
  },
  {
    id: 'steak-minute',
    name: 'Minute steak',
    section: 'steaks',
    description: 'C-grade minute steak. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
    priceCents: 18000,
    imageHint: 'minute',
    ...PACK,
  },
  {
    id: 'steak-tomahawk',
    name: 'Tomahawk',
    section: 'steaks',
    description: 'C-grade tomahawk. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
    priceCents: 31000,
    imageHint: 'tomahawk',
    ...PACK,
  },
  {
    id: 'steak-fillet-net-fat',
    name: 'Fillet in net fat',
    section: 'steaks',
    description: 'C-grade fillet wrapped in caul fat. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
    priceCents: 33000,
    cutNotes: 'Wrapped in caul fat',
    imageHint: 'fillet-net',
    ...PACK,
  },
  {
    id: 'espetada-beef-rump',
    name: 'Beef rump espetada',
    section: 'espetadas',
    description: 'Beef rump on a skewer.',
    priceCents: 16000,
    unitLabel: 'per pack',
    stockLevel: 10,
    lowStockThreshold: 3,
    nextArrivalAt: '2027-01-15T08:00:00+02:00',
    imageHint: 'espetada-beef',
    carcassBatchId: null,
  },
  {
    id: 'espetada-pork',
    name: 'Pork espetada',
    section: 'espetadas',
    description: 'Pork on a skewer.',
    priceCents: 11000,
    unitLabel: 'per pack',
    stockLevel: 10,
    lowStockThreshold: 3,
    nextArrivalAt: '2027-01-15T08:00:00+02:00',
    imageHint: 'espetada-pork',
    carcassBatchId: null,
  },
  {
    id: 'espetada-chicken',
    name: 'Chicken espetada',
    section: 'espetadas',
    description: 'Chicken on a skewer.',
    priceCents: 13000,
    unitLabel: 'per pack',
    stockLevel: 10,
    lowStockThreshold: 3,
    nextArrivalAt: '2027-01-15T08:00:00+02:00',
    imageHint: 'espetada-chicken',
    carcassBatchId: null,
  },
  {
    id: 'biltong-beef',
    name: 'Beef biltong',
    section: 'biltong',
    description: 'Beef biltong from the butchery.',
    priceCents: 35000,
    unitLabel: '1 kg',
    weightGrams: 1000,
    stockLevel: 10,
    lowStockThreshold: 3,
    nextArrivalAt: '2027-01-15T08:00:00+02:00',
    imageHint: 'biltong',
    carcassBatchId: null,
  },
  {
    id: 'other-patties',
    name: 'Beef patties',
    section: 'other',
    description: 'Beef patties.',
    priceCents: 17000,
    imageHint: 'patties',
    ...PACK,
  },
  {
    id: 'other-sosaties',
    name: 'Sosaties',
    section: 'other',
    description: 'Sosaties.',
    priceCents: 21000,
    imageHint: 'sosaties',
    ...PACK,
  },
];

export function assertStockRules(products: Product[] = PRODUCTS): void {
  for (const p of products) {
    if (p.stockLevel <= p.lowStockThreshold && !p.nextArrivalAt) {
      throw new Error(`Stock rule: ${p.id} needs nextArrivalAt`);
    }
  }
}

assertStockRules();

export const SECTION_META: Record<
  Product['section'],
  { title: string; blurb: string }
> = {
  steaks: {
    title: 'Steaks',
    blurb: 'C-grade. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
  },
  espetadas: {
    title: 'Espetadas',
    blurb: 'Beef, pork, and chicken, ready for the fire.',
  },
  biltong: {
    title: 'Biltong',
    blurb: 'Beef biltong from the butchery.',
  },
  other: {
    title: 'Patties & Sosaties',
    blurb: 'Beef patties and sosaties, packed by the kilogram.',
  },
};

export const DEMO_ORDERS: Order[] = [
  {
    id: 'ord-demo-001',
    orderRef: 'LC-261020-014',
    createdAt: '2026-10-20T14:22:00+02:00',
    customerId: 'user-customer-demo',
    fulfilment: 'pop_collect',
    popId: 'ultimate-outdoor-piet-retief',
    storeStatus: 'confirmed',
    fulfilmentStatus: 'packing',
    packCheckAcceptedAt: '2026-10-20T14:20:00+02:00',
    paymentStatus: 'paid',
    amountEstimated: { cents: 46000, currency: 'ZAR' },
    paymentMethod: 'stub',
    customerName: 'Demo Customer',
    phone: '+27 82 000 0000',
    lines: [
      {
        productId: 'steak-ribeye',
        productName: 'Ribeye',
        quantity: 1,
        unitPriceCents: 29000,
      },
      {
        productId: 'other-patties',
        productName: 'Beef patties',
        quantity: 1,
        unitPriceCents: 17000,
      },
    ],
    totalCents: 46000,
    statusEvents: [
      {
        id: 'ev-demo-1',
        orderId: 'ord-demo-001',
        fromStatus: null,
        toStatus: 'placed',
        createdAt: '2026-10-20T14:20:00+02:00',
      },
      {
        id: 'ev-demo-2',
        orderId: 'ord-demo-001',
        fromStatus: 'placed',
        toStatus: 'confirmed',
        createdAt: '2026-10-20T14:21:00+02:00',
      },
      {
        id: 'ev-demo-3',
        orderId: 'ord-demo-001',
        fromStatus: 'confirmed',
        toStatus: 'packing',
        createdAt: '2026-10-20T14:22:00+02:00',
      },
    ],
  },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getBatch(id: string): CarcassBatch | undefined {
  return BATCHES.find((b) => b.id === id);
}

export function getBatchByQr(code: string): CarcassBatch | undefined {
  const normalised = decodeURIComponent(code).trim().toUpperCase();
  return BATCHES.find(
    (b) =>
      b.qrCode.toUpperCase() === normalised ||
      b.carcassNumber.toUpperCase() === normalised
  );
}

export function productsForBatch(batchId: string): Product[] {
  return PRODUCTS.filter((p) => p.carcassBatchId === batchId);
}
