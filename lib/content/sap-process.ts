import type { L10n } from '@/lib/content/profile';

/**
 * The buying and selling process as SAP records it: nine documents, each built on the ones before.
 * The documents are invented examples. `real` holds what DocFlow found at that step in the public
 * BPI Challenge 2019 log, from the project's generated report, `eval/results/rules.md`.
 */
export type StepId = 'pr' | 'po' | 'gr' | 'iv' | 'pay' | 'so' | 'dlv' | 'gi' | 'bil';

export type ProcessStep = {
  id: StepId;
  cycle: 'buy' | 'sell';
  /** The SAP transaction that creates the document. */
  transaction: string;
  title: L10n;
  what: L10n;
  number: string;
  fields: { label: L10n; value: string }[];
  needs: StepId[];
  real?: L10n;
};

const F = {
  vendor: { en: 'Supplier', de: 'Lieferant' },
  customer: { en: 'Customer', de: 'Kunde' },
  material: { en: 'Material', de: 'Material' },
  quantity: { en: 'Quantity', de: 'Menge' },
  price: { en: 'Price per bag', de: 'Preis je Sack' },
  value: { en: 'Value', de: 'Wert' },
  stock: { en: 'Stock', de: 'Bestand' },
  movement: { en: 'Movement type', de: 'Bewegungsart' },
  terms: { en: 'Payment terms', de: 'Zahlungsbedingung' },
  plant: { en: 'Plant', de: 'Werk' },
  clears: { en: 'Clears invoice', de: 'Gleicht Rechnung aus' },
} satisfies Record<string, L10n>;

// TODO(review DE)
export const PROCESS: ProcessStep[] = [
  {
    id: 'pr',
    cycle: 'buy',
    transaction: 'ME51N',
    title: { en: 'Purchase requisition', de: 'Bestellanforderung' },
    what: {
      en: 'Someone asks for material. Nothing has been ordered yet.',
      de: 'Jemand meldet Bedarf an. Bestellt ist noch nichts.',
    },
    number: '10004521',
    fields: [
      { label: F.material, value: '100-UREA-50' },
      { label: F.quantity, value: '500' },
      { label: F.plant, value: '1000' },
    ],
    needs: [],
  },
  {
    id: 'po',
    cycle: 'buy',
    transaction: 'ME21N',
    title: { en: 'Purchase order', de: 'Bestellung' },
    what: {
      en: 'The request becomes an order to a supplier, with a fixed quantity and price.',
      de: 'Aus der Anforderung wird eine Bestellung beim Lieferanten, mit fester Menge und festem Preis.',
    },
    number: '4500000123',
    fields: [
      { label: F.vendor, value: 'V-100234' },
      { label: F.quantity, value: '500' },
      { label: F.price, value: 'PKR 4,800' },
      { label: F.value, value: 'PKR 2,400,000' },
      { label: F.terms, value: 'NT30' },
    ],
    needs: ['pr'],
    real: {
      en: '3,693 items had an invoice dated before their order was created.',
      de: 'Bei 3.693 Positionen war die Rechnung älter als die Bestellung.',
    },
  },
  {
    id: 'gr',
    cycle: 'buy',
    transaction: 'MIGO',
    title: { en: 'Goods receipt', de: 'Wareneingang' },
    what: {
      en: 'The goods arrive and are counted. Stock goes up.',
      de: 'Die Ware kommt an und wird gezählt. Der Bestand steigt.',
    },
    number: '5000000456',
    fields: [
      { label: F.movement, value: '101' },
      { label: F.quantity, value: '500' },
      { label: F.stock, value: '+500' },
    ],
    needs: ['po'],
    real: {
      en: 'In 5,149 items the same person placed the order and recorded the goods, so nobody else checked.',
      de: 'Bei 5.149 Positionen hat dieselbe Person bestellt und den Wareneingang gebucht, also ohne zweite Kontrolle.',
    },
  },
  {
    id: 'iv',
    cycle: 'buy',
    transaction: 'MIRO',
    title: { en: 'Invoice check', de: 'Rechnungsprüfung' },
    what: {
      en: "The supplier's invoice is compared with the order and the goods receipt. It can be paid when all three agree.",
      de: 'Die Rechnung wird mit Bestellung und Wareneingang verglichen. Stimmen alle drei überein, kann sie bezahlt werden.',
    },
    number: '5105600123',
    fields: [],
    needs: ['po', 'gr'],
    real: {
      en: 'Of the items invoiced and resolved, 78.3% matched the first time. 39,741 items were blocked and released later.',
      de: 'Von den abgerechneten und abgeschlossenen Positionen passten 78,3 % beim ersten Mal. 39.741 wurden gesperrt und später freigegeben.',
    },
  },
  {
    id: 'pay',
    cycle: 'buy',
    transaction: 'F-53',
    title: { en: 'Payment', de: 'Zahlung' },
    what: {
      en: 'The supplier is paid and the open invoice is cleared.',
      de: 'Der Lieferant wird bezahlt und die offene Rechnung ausgeglichen.',
    },
    number: '1500000089',
    fields: [
      { label: F.vendor, value: 'V-100234' },
      { label: F.clears, value: '5105600123' },
      { label: F.value, value: 'PKR 2,400,000' },
    ],
    needs: ['iv'],
    real: {
      en: 'Invoices that had been blocked took a median of 50.8 days to clear, matched ones 38.8. 654 items were paid before any goods arrived.',
      de: 'Zuvor gesperrte Rechnungen brauchten im Median 50,8 Tage bis zum Ausgleich, passende 38,8. 654 Positionen wurden bezahlt, bevor Ware da war.',
    },
  },
  {
    id: 'so',
    cycle: 'sell',
    transaction: 'VA01',
    title: { en: 'Sales order', de: 'Kundenauftrag' },
    what: {
      en: 'A customer orders. The system checks that there is stock to promise.',
      de: 'Ein Kunde bestellt. Das System prüft, ob Bestand zugesagt werden kann.',
    },
    number: '12345',
    fields: [
      { label: F.customer, value: 'C-500118' },
      { label: F.material, value: '100-UREA-50' },
      { label: F.quantity, value: '500' },
    ],
    needs: ['gr'],
  },
  {
    id: 'dlv',
    cycle: 'sell',
    transaction: 'VL01N',
    title: { en: 'Delivery', de: 'Auslieferung' },
    what: {
      en: 'The warehouse gets its instruction: what to pick, and for whom.',
      de: 'Das Lager erhält den Auftrag: was zu packen ist und für wen.',
    },
    number: '80001234',
    fields: [
      { label: F.customer, value: 'C-500118' },
      { label: F.quantity, value: '500' },
      { label: F.plant, value: '1000' },
    ],
    needs: ['so'],
  },
  {
    id: 'gi',
    cycle: 'sell',
    transaction: 'VL02N',
    title: { en: 'Goods issue', de: 'Warenausgang' },
    what: {
      en: 'The goods leave the warehouse. Stock goes down.',
      de: 'Die Ware verlässt das Lager. Der Bestand sinkt.',
    },
    number: '4900001234',
    fields: [
      { label: F.movement, value: '601' },
      { label: F.quantity, value: '500' },
      { label: F.stock, value: '−500' },
    ],
    needs: ['dlv'],
  },
  {
    id: 'bil',
    cycle: 'sell',
    transaction: 'VF01',
    title: { en: 'Customer invoice', de: 'Faktura' },
    what: {
      en: 'The customer is invoiced for what actually left the warehouse.',
      de: 'Dem Kunden wird berechnet, was das Lager tatsächlich verlassen hat.',
    },
    number: '90001234',
    fields: [
      { label: F.customer, value: 'C-500118' },
      { label: F.quantity, value: '500' },
    ],
    needs: ['gi'],
  },
];

/** The three documents side by side; a goods receipt carries no price. */
export const MATCH = {
  quantity: ['500', '500', '500'],
  price: { agrees: ['4,800', '–', '4,800'], high: ['4,800', '–', '4,900'] },
} as const;
