export type Language = 'th' | 'en' | 'my';

export type AppTab = 'ledger' | 'catalog' | 'builder' | 'qlist';

export type ProductCategory = 'all' | 'breast' | 'wing' | 'leg' | 'other';

export interface PromoProduct {
  code: string;
  th: string;
  en: string;
  my: string;
  badge: string;
  badgeEn: string;
  badgeMy: string;
  price: number;
  pack: string;
  img: string;
}

export interface CutProduct {
  code: string;
  cat: Exclude<ProductCategory, 'all'>;
  th: string;
  en: string;
  my: string;
  protein: number;
  price: number;
  pack: string;
}

export type CartMap = Record<string, number>;

export type TransactionType = 'income' | 'expense';

export interface LedgerTransaction {
  id: string;
  date: string;
  type: TransactionType;
  category: string;
  amount: number;
  note: string;
}

export type QuotationStatus = 'pending' | 'approved' | 'billed' | 'cancelled';

export interface QuotationLineItem {
  id: string;
  code: string;
  name: string;
  qtyKg: number;
  unitPrice: number;
}

export interface Quotation {
  id: string;
  quotationNo: string;
  issueDate: string;
  validUntil: string;
  customerName: string;
  customerPhone: string;
  customerTaxId: string;
  customerAddress: string;
  items: QuotationLineItem[];
  includeVat: boolean;
  notes: string;
  status: QuotationStatus;
  createdAt: number;
}
