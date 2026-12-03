import { useCallback, useEffect, useMemo, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { CatalogView } from './components/CatalogView';
import { LedgerView } from './components/LedgerView';
import { QuotationBuilderView } from './components/QuotationBuilderView';
import { QuotationListView } from './components/QuotationListView';
import { WorkspaceModal } from './components/WorkspaceModal';
import { findProductByCode, getVolumeDiscountRate } from './data/catalog';
import { I18N } from './data/i18n';
import {
  AppTab,
  CartMap,
  Language,
  LedgerTransaction,
  Quotation,
  QuotationLineItem,
  QuotationStatus,
} from './types';
import {
  calculateQuotationTotals,
  getInitialCart,
  getInitialLanguage,
  getInitialQuotations,
  getInitialTransactions,
  getLocalDateStr,
  safeWriteStorage,
  STORAGE_KEYS,
} from './utils/storage';

function buildEmptyQuotation(quotations: Quotation[], items: QuotationLineItem[] = []): Quotation {
  const today = new Date();
  const ym = `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}`;
  const seq = String(quotations.length + 1).padStart(3, '0');
  return {
    id: 'qt-' + Date.now(),
    quotationNo: `QT-${ym}-${seq}`,
    issueDate: getLocalDateStr(0),
    validUntil: getLocalDateStr(14),
    customerName: '',
    customerPhone: '',
    customerTaxId: '',
    customerAddress: '',
    items,
    includeVat: false,
    notes: 'ชำระเงินสดหรือโอนเมื่อส่งมอบสินค้า · จัดส่งฟรีเมื่อสั่ง 100 กก. ขึ้นไป',
    status: 'pending',
    createdAt: Date.now(),
  };
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  // Start on 'catalog' tab so initial view directly mirrors the exported Stitch screen
  const [activeTab, setActiveTab] = useState<AppTab>('catalog');
  const [cart, setCart] = useState<CartMap>(getInitialCart);
  const [transactions, setTransactions] = useState<LedgerTransaction[]>(getInitialTransactions);
  const [quotations, setQuotations] = useState<Quotation[]>(getInitialQuotations);
  const [draftQuotation, setDraftQuotation] = useState<Quotation>(() =>
    buildEmptyQuotation(getInitialQuotations())
  );
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const t = I18N[lang];

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    safeWriteStorage(STORAGE_KEYS.LANG, lang);
  }, [lang]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.CART, cart);
  }, [cart]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.LEDGER, transactions);
    safeWriteStorage(STORAGE_KEYS.LEDGER_INIT, true);
  }, [transactions]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.QUOTATIONS, quotations);
    safeWriteStorage(STORAGE_KEYS.QUOTATIONS_INIT, true);
  }, [quotations]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  const cartCountKg = useMemo(
    () => Object.values(cart).reduce((sum, kg) => sum + (kg > 0 ? kg : 0), 0),
    [cart]
  );

  const handleUpdateCart = (code: string, deltaKg: number) => {
    setCart((prev) => {
      const nextQty = Math.max(0, (prev[code] || 0) + deltaKg);
      const next = { ...prev };
      if (nextQty === 0) {
        delete next[code];
      } else {
        next[code] = nextQty;
      }
      return next;
    });
  };

  const handleSetCartQty = (code: string, qtyKg: number) => {
    setCart((prev) => {
      const next = { ...prev };
      if (qtyKg <= 0) {
        delete next[code];
      } else {
        next[code] = qtyKg;
      }
      return next;
    });
  };

  const handleClearCart = () => {
    setCart({});
  };

  const handleCheckoutToIncome = () => {
    const keys = Object.keys(cart).filter((k) => cart[k] > 0);
    if (keys.length === 0) {
      showToast(lang === 'en' ? 'Please select at least 1 product' : 'กรุณาเลือกสินค้าอย่างน้อย 1 รายการ');
      return;
    }

    let subtotal = 0;
    let totalKg = 0;
    const names: string[] = [];

    for (const code of keys) {
      const product = findProductByCode(code);
      if (!product) continue;
      const kg = cart[code];
      totalKg += kg;
      subtotal += kg * product.price;
      names.push(`${product[lang] || product.th} ${kg} ${t.kg_unit}`);
    }

    const rate = getVolumeDiscountRate(totalKg);
    const netTotal = subtotal - Math.round(subtotal * rate);

    const newTx: LedgerTransaction = {
      id: 'tx-' + Date.now(),
      date: getLocalDateStr(),
      type: 'income',
      category: 'ขายชิ้นส่วนไก่สด',
      amount: netTotal,
      note: `สั่งซื้อสินค้า (${totalKg} กก., ลด ${Math.round(rate * 100)}%): ${names.join(', ')}`,
    };

    setTransactions((prev) => [newTx, ...prev]);
    setCart({});
    showToast(
      lang === 'en'
        ? 'Order recorded as income'
        : lang === 'my'
        ? 'ဝင်ငွေအဖြစ် သိမ်းဆည်းပြီးပါပြီ'
        : 'บันทึกคำสั่งซื้อเป็นรายรับเรียบร้อย'
    );
  };

  const cartToLineItems = useCallback((): QuotationLineItem[] => {
    return Object.keys(cart)
      .filter((k) => cart[k] > 0)
      .map((code) => {
        const product = findProductByCode(code);
        if (!product) return null;
        return {
          id: 'qi-' + code + '-' + Date.now(),
          code,
          name: product[lang] || product.th,
          qtyKg: cart[code],
          unitPrice: product.price,
        };
      })
      .filter((x): x is QuotationLineItem => x !== null);
  }, [cart, lang]);

  const handleGoToQuotationFromCart = () => {
    const items = cartToLineItems();
    if (items.length > 0) {
      setDraftQuotation((prev) => ({
        ...prev,
        items,
      }));
    }
    setActiveTab('builder');
  };

  const handleImportCartToDraft = () => {
    const items = cartToLineItems();
    if (items.length > 0) {
      setDraftQuotation((prev) => ({ ...prev, items }));
      showToast(lang === 'en' ? 'Imported items from cart' : 'ดึงรายการจากตะกร้าเรียบร้อย');
    }
  };

  const handleAddTransaction = (tx: Omit<LedgerTransaction, 'id'>) => {
    const created: LedgerTransaction = {
      ...tx,
      id: 'tx-' + Date.now(),
    };
    setTransactions((prev) => [created, ...prev]);
    showToast(lang === 'en' ? 'Transaction saved' : 'บันทึกรายการเรียบร้อย');
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
    showToast(lang === 'en' ? 'Entry removed' : 'ลบรายการแล้ว');
  };

  const handleSaveQuotation = (q: Quotation) => {
    setQuotations((prev) => {
      const exists = prev.some((item) => item.id === q.id);
      if (exists) {
        return prev.map((item) => (item.id === q.id ? q : item));
      }
      return [q, ...prev];
    });
    showToast(lang === 'en' ? 'Quotation saved' : 'บันทึกใบเสนอราคาเรียบร้อย');
    setActiveTab('qlist');
  };

  const handleUpdateQuotationStatus = (id: string, status: QuotationStatus) => {
    setQuotations((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
    showToast(lang === 'en' ? 'Status updated' : 'อัปเดตสถานะเรียบร้อย');
  };

  const handleRecordQuotationToIncome = (q: Quotation) => {
    const totals = calculateQuotationTotals(q);
    const newTx: LedgerTransaction = {
      id: 'tx-qt-' + Date.now(),
      date: getLocalDateStr(),
      type: 'income',
      category: 'ขายส่งตามใบเสนอราคา',
      amount: totals.netTotal,
      note: `${q.quotationNo} · ${q.customerName} (${totals.totalKg} กก.)`,
    };
    setTransactions((prev) => [newTx, ...prev]);
    setQuotations((prev) =>
      prev.map((item) => (item.id === q.id ? { ...item, status: 'billed' } : item))
    );
    showToast(lang === 'en' ? 'Recorded quotation as income' : 'บันทึกใบเสนอราคาเป็นรายรับแล้ว');
  };

  const handleDeleteQuotation = (id: string) => {
    setQuotations((prev) => prev.filter((q) => q.id !== id));
    showToast(lang === 'en' ? 'Quotation deleted' : 'ลบใบเสนอราคาแล้ว');
  };

  const handleImportBackup = (data: {
    transactions?: LedgerTransaction[];
    quotations?: Quotation[];
  }) => {
    if (data.transactions) setTransactions(data.transactions);
    if (data.quotations) setQuotations(data.quotations);
    showToast(lang === 'en' ? 'Backup restored' : 'นำเข้าข้อมูลสำรองเรียบร้อย');
  };

  const handleResetDemo = () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.LEDGER_INIT);
      localStorage.removeItem(STORAGE_KEYS.QUOTATIONS_INIT);
      localStorage.removeItem(STORAGE_KEYS.LEDGER);
      localStorage.removeItem(STORAGE_KEYS.QUOTATIONS);
      localStorage.removeItem(STORAGE_KEYS.CART);
    } catch {
      // Ignore storage errors
    }
    setTransactions(getInitialTransactions());
    setQuotations(getInitialQuotations());
    setCart({ '02': 60, '09': 60 });
    showToast(lang === 'en' ? 'Reset to sample data' : 'รีเซ็ตข้อมูลตัวอย่างแล้ว');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8F7] text-[#281715]">
      <AppHeader
        lang={lang}
        onChangeLang={setLang}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenWorkspace={() => setWorkspaceOpen(true)}
        t={t}
        cartCountKg={cartCountKg}
        quotationsCount={quotations.length}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'catalog' && (
          <CatalogView
            lang={lang}
            t={t}
            cart={cart}
            onUpdateCart={handleUpdateCart}
            onSetCartQty={handleSetCartQty}
            onClearCart={handleClearCart}
            onCheckoutToIncome={handleCheckoutToIncome}
            onGoToQuotation={handleGoToQuotationFromCart}
          />
        )}

        {activeTab === 'ledger' && (
          <LedgerView
            lang={lang}
            t={t}
            transactions={transactions}
            onAddTransaction={handleAddTransaction}
            onDeleteTransaction={handleDeleteTransaction}
          />
        )}

        {activeTab === 'builder' && (
          <QuotationBuilderView
            lang={lang}
            t={t}
            draft={draftQuotation}
            onChangeDraft={setDraftQuotation}
            onSaveQuotation={handleSaveQuotation}
            onImportFromCart={handleImportCartToDraft}
            cartHasItems={cartCountKg > 0}
          />
        )}

        {activeTab === 'qlist' && (
          <QuotationListView
            lang={lang}
            t={t}
            quotations={quotations}
            onCreateNew={() => {
              setDraftQuotation(buildEmptyQuotation(quotations, cartToLineItems()));
              setActiveTab('builder');
            }}
            onEditQuotation={(q) => {
              setDraftQuotation(q);
              setActiveTab('builder');
            }}
            onUpdateStatus={handleUpdateQuotationStatus}
            onRecordToIncome={handleRecordQuotationToIncome}
            onDeleteQuotation={handleDeleteQuotation}
          />
        )}
      </main>

      <footer className="border-t border-[#E5BDB8] bg-white py-4 px-4 sm:px-6 no-print">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#5C403C]">
          <span>{t.brand_title} · GMP / ISO Wholesale Poultry</span>
          <span>100+ {t.kg_unit} (-5%) · 200+ {t.kg_unit} (-7%)</span>
        </div>
      </footer>

      <WorkspaceModal
        open={workspaceOpen}
        onClose={() => setWorkspaceOpen(false)}
        lang={lang}
        transactions={transactions}
        quotations={quotations}
        onImportBackup={handleImportBackup}
        onResetDemo={handleResetDemo}
      />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-24 right-4 z-50 px-4 py-2.5 rounded-md bg-[#3F2C29] text-[#FFEDEA] font-label text-[14px] font-semibold shadow-md no-print"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
