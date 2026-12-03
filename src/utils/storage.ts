import { CartMap, Language, LedgerTransaction, Quotation } from '../types';

export const STORAGE_KEYS = {
  LEDGER: 'knc_ledger_transactions_v2',
  LEDGER_INIT: 'knc_ledger_initialized_v1',
  QUOTATIONS: 'knc_quotations_v1',
  QUOTATIONS_INIT: 'knc_quotations_initialized_v1',
  CART: 'knc_cart_v1',
  LANG: 'knc_lang_v1',
  FB_CONFIG: 'sff_firebase_config_v1',
};

export function safeReadStorage<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function safeWriteStorage<T>(key: string, val: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignore storage quota errors
  }
}

export function getLocalDateStr(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return (
    d.getFullYear() +
    '-' +
    String(d.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(d.getDate()).padStart(2, '0')
  );
}

export function getInitialCart(): CartMap {
  const stored = safeReadStorage<CartMap>(STORAGE_KEYS.CART);
  if (stored && typeof stored === 'object') return stored;
  // Matches the exact initial cart state in Stitch HTML: 02 (60 kg) and 09 (60 kg)
  return { '02': 60, '09': 60 };
}

export function getInitialLanguage(): Language {
  const stored = safeReadStorage<Language>(STORAGE_KEYS.LANG);
  if (stored === 'th' || stored === 'en' || stored === 'my') return stored;
  return 'th';
}

export function getInitialTransactions(): LedgerTransaction[] {
  const initialized = safeReadStorage<boolean>(STORAGE_KEYS.LEDGER_INIT);
  const stored = safeReadStorage<LedgerTransaction[]>(STORAGE_KEYS.LEDGER);
  if (initialized && Array.isArray(stored)) return stored;

  const seed: LedgerTransaction[] = [
    {
      id: 'tx-seed-1',
      date: getLocalDateStr(0),
      type: 'income',
      category: 'ขายชิ้นส่วนไก่สด',
      amount: 14725,
      note: 'ขายส่งอกลอกหนัง 100 กก. + น่องติดสะโพก 80 กก. (ลด 5%) · ร้านข้าวมันไก่เจ๊พร',
    },
    {
      id: 'tx-seed-2',
      date: getLocalDateStr(-1),
      type: 'expense',
      category: 'ซื้อวัตถุดิบไก่สด',
      amount: 22400,
      note: 'รับไก่สดฟาร์มปิด EVAP รอบเช้า 400 กก.',
    },
    {
      id: 'tx-seed-3',
      date: getLocalDateStr(-1),
      type: 'income',
      category: 'ขายส่งตามใบเสนอราคา',
      amount: 25110,
      note: 'QT-202612-001 · โรงแรมสยามพาเลซ (240 กก. ลด 7%)',
    },
    {
      id: 'tx-seed-4',
      date: getLocalDateStr(-2),
      type: 'expense',
      category: 'ค่าขนส่ง / น้ำมันรถห้องเย็น',
      amount: 1850,
      note: 'เติมน้ำมันรถห้องเย็นส่งเขตบางนา-สมุทรปราการ',
    },
    {
      id: 'tx-seed-5',
      date: getLocalDateStr(-3),
      type: 'expense',
      category: 'ค่าบรรจุภัณฑ์ / น้ำแข็ง',
      amount: 960,
      note: 'ถุงบรรจุ 5 กก. และน้ำแข็งเกล็ดแช่รักษาความสด',
    },
  ];
  safeWriteStorage(STORAGE_KEYS.LEDGER, seed);
  safeWriteStorage(STORAGE_KEYS.LEDGER_INIT, true);
  return seed;
}

export function getInitialQuotations(): Quotation[] {
  const initialized = safeReadStorage<boolean>(STORAGE_KEYS.QUOTATIONS_INIT);
  const stored = safeReadStorage<Quotation[]>(STORAGE_KEYS.QUOTATIONS);
  if (initialized && Array.isArray(stored)) return stored;

  const seed: Quotation[] = [
    {
      id: 'qt-seed-1',
      quotationNo: 'QT-202612-001',
      issueDate: getLocalDateStr(-2),
      validUntil: getLocalDateStr(12),
      customerName: 'โรงแรมสยามพาเลซ (ฝ่ายจัดซื้ออาหาร)',
      customerPhone: '02-884-1920',
      customerTaxId: '0105548019281',
      customerAddress: '88 ถ.พระราม 4 แขวงสุริยวงศ์ เขตบางรัก กรุงเทพฯ 10500',
      items: [
        { id: 'i1', code: '02', name: 'อกลอกหนัง', qtyKg: 120, unitPrice: 84 },
        { id: 'i2', code: '06', name: 'ปีกกลาง', qtyKg: 60, unitPrice: 123 },
        { id: 'i3', code: '11', name: 'สะโพก', qtyKg: 60, unitPrice: 93 },
      ],
      includeVat: false,
      notes: 'จัดส่งรถห้องเย็นฟรีเมื่อสั่ง 100 กก. ขึ้นไป · เครดิต 7 วัน',
      status: 'billed',
      createdAt: Date.now() - 86400000 * 2,
    },
    {
      id: 'qt-seed-2',
      quotationNo: 'QT-202612-002',
      issueDate: getLocalDateStr(0),
      validUntil: getLocalDateStr(14),
      customerName: 'ครัวคุณแม่ แคทเทอริ่ง',
      customerPhone: '089-412-5590',
      customerTaxId: '',
      customerAddress: '142/9 หมู่ 4 ต.บางพลีใหญ่ อ.บางพลี จ.สมุทรปราการ 10540',
      items: [
        { id: 'i4', code: '09', name: 'น่องติดสะโพก', qtyKg: 80, unitPrice: 87 },
        { id: 'i5', code: '03', name: 'สันใน', qtyKg: 40, unitPrice: 89 },
        { id: 'i6', code: 'P6', name: 'น่องติดสะโพกเลาะกระดูกหมักเครื่องเทศ', qtyKg: 30, unitPrice: 105 },
      ],
      includeVat: false,
      notes: 'ชำระเงินโอนหรือเงินสดเมื่อรับสินค้า · ตรวจรับสินค้าหน้างาน',
      status: 'approved',
      createdAt: Date.now() - 3600000 * 4,
    },
    {
      id: 'qt-seed-3',
      quotationNo: 'QT-202612-003',
      issueDate: getLocalDateStr(0),
      validUntil: getLocalDateStr(7),
      customerName: 'ร้านไก่ทอดหาดใหญ่ สาขา 3',
      customerPhone: '081-776-3302',
      customerTaxId: '',
      customerAddress: 'ตลาดสี่มุมเมือง ต.คูคต อ.ลำลูกกา จ.ปทุมธานี 12130',
      items: [
        { id: 'i7', code: '10', name: 'น่อง', qtyKg: 50, unitPrice: 82 },
        { id: 'i8', code: '05', name: 'ปีกบน', qtyKg: 40, unitPrice: 79 },
      ],
      includeVat: false,
      notes: 'สั่งเพิ่มอีก 10 กก. รับส่วนลด 5% ทันที',
      status: 'pending',
      createdAt: Date.now() - 1800000,
    },
  ];

  safeWriteStorage(STORAGE_KEYS.QUOTATIONS, seed);
  safeWriteStorage(STORAGE_KEYS.QUOTATIONS_INIT, true);
  return seed;
}

export function calculateQuotationTotals(q: Pick<Quotation, 'items' | 'includeVat'>) {
  const totalKg = q.items.reduce((sum, item) => sum + Number(item.qtyKg || 0), 0);
  const subtotal = q.items.reduce(
    (sum, item) => sum + Number(item.qtyKg || 0) * Number(item.unitPrice || 0),
    0
  );
  const discountRate = totalKg >= 200 ? 0.07 : totalKg >= 100 ? 0.05 : 0;
  const discountAmt = Math.round(subtotal * discountRate);
  const afterDiscount = subtotal - discountAmt;
  const vatAmt = q.includeVat ? Math.round(afterDiscount * 0.07) : 0;
  const netTotal = afterDiscount + vatAmt;
  return { totalKg, subtotal, discountRate, discountAmt, afterDiscount, vatAmt, netTotal };
}
