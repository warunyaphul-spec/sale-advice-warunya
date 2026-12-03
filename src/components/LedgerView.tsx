import React, { useMemo, useState } from 'react';
import { formatBaht } from '../data/catalog';
import { TranslationDict } from '../data/i18n';
import { Language, LedgerTransaction, TransactionType } from '../types';
import { getLocalDateStr } from '../utils/storage';

interface LedgerViewProps {
  lang: Language;
  t: TranslationDict;
  transactions: LedgerTransaction[];
  onAddTransaction: (tx: Omit<LedgerTransaction, 'id'>) => void;
  onDeleteTransaction: (id: string) => void;
}

const INCOME_CATEGORIES = [
  'ขายชิ้นส่วนไก่สด',
  'ขายส่งตามใบเสนอราคา',
  'ขายสินค้าโปรโมชัน',
  'รายรับอื่นๆ',
];

const EXPENSE_CATEGORIES = [
  'ซื้อวัตถุดิบไก่สด',
  'ค่าขนส่ง / น้ำมันรถห้องเย็น',
  'ค่าบรรจุภัณฑ์ / น้ำแข็ง',
  'ค่าแรงงาน / คลังสินค้า',
  'ค่าสาธารณูปโภค / อื่นๆ',
];

export const LedgerView: React.FC<LedgerViewProps> = ({
  lang,
  t,
  transactions,
  onAddTransaction,
  onDeleteTransaction,
}) => {
  const [txType, setTxType] = useState<TransactionType>('income');
  const [date, setDate] = useState<string>(getLocalDateStr());
  const [category, setCategory] = useState<string>(INCOME_CATEGORIES[0]);
  const [amount, setAmount] = useState<string>('');
  const [note, setNote] = useState<string>('');

  const [filterType, setFilterType] = useState<'all' | TransactionType>('all');
  const [search, setSearch] = useState<string>('');

  const handleTypeSwitch = (next: TransactionType) => {
    setTxType(next);
    setCategory(next === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) return;

    onAddTransaction({
      date: date || getLocalDateStr(),
      type: txType,
      category,
      amount: numericAmount,
      note: note.trim() || category,
    });
    setAmount('');
    setNote('');
  };

  const totals = useMemo(() => {
    let income = 0;
    let expense = 0;
    let incomeCount = 0;
    let expenseCount = 0;
    for (const item of transactions) {
      if (item.type === 'income') {
        income += Number(item.amount || 0);
        incomeCount += 1;
      } else {
        expense += Number(item.amount || 0);
        expenseCount += 1;
      }
    }
    return {
      income,
      expense,
      net: income - expense,
      incomeCount,
      expenseCount,
    };
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return transactions.filter((tx) => {
      const matchesType = filterType === 'all' || tx.type === filterType;
      const matchesSearch =
        !q ||
        tx.note.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q) ||
        tx.date.includes(q);
      return matchesType && matchesSearch;
    });
  }, [transactions, filterType, search]);

  const categoryBreakdown = useMemo(() => {
    const map = new Map<string, { category: string; type: TransactionType; total: number }>();
    for (const tx of transactions) {
      const key = `${tx.type}::${tx.category}`;
      const existing = map.get(key);
      if (existing) {
        existing.total += Number(tx.amount || 0);
      } else {
        map.set(key, { category: tx.category, type: tx.type, total: Number(tx.amount || 0) });
      }
    }
    return Array.from(map.values())
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);
  }, [transactions]);

  const maxBreakdown = useMemo(
    () => Math.max(1, ...categoryBreakdown.map((c) => c.total)),
    [categoryBreakdown]
  );

  const handleExportCsv = () => {
    const header = ['Date', 'Type', 'Category', 'Note', 'Amount (THB)'];
    const rows = filteredTransactions.map((tx) => [
      tx.date,
      tx.type,
      `"${tx.category.replace(/"/g, '""')}"`,
      `"${tx.note.replace(/"/g, '""')}"`,
      String(tx.amount),
    ]);
    const csv = '\uFEFF' + [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `knc-ledger-${getLocalDateStr()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeCategories = txType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  return (
    <div className="flex flex-col gap-6">
      {/* Header Banner */}
      <section className="bg-white border border-[#E5BDB8] rounded-2xl p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-[#281715]">
            {t.ledger_heading}
          </h2>
          <p className="font-body text-[14px] leading-[21px] text-[#5C403C] mt-0.5">
            {t.ledger_subheading}
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#FFE9E6] text-[#281715] border border-[#E5BDB8] font-label text-[13px] font-semibold hover:bg-[#FFE2DE] whitespace-nowrap shrink-0 transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            download
          </span>
          <span>{t.export_csv}</span>
        </button>
      </section>

      {/* KPI Summary Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-[#E5BDB8] rounded-2xl p-5 shadow-sm flex flex-col gap-1">
          <div className="flex items-center justify-between text-[13px] text-[#5C403C]">
            <span className="font-medium">{t.total_income}</span>
            <span className="font-mono text-[12px] text-[#15803D] tabular-nums">
              {totals.incomeCount} {t.items_unit}
            </span>
          </div>
          <p className="font-headline text-[26px] leading-[34px] font-bold text-[#15803D] tabular-nums">
            {formatBaht(totals.income)}
          </p>
        </div>

        <div className="bg-white border border-[#E5BDB8] rounded-2xl p-5 shadow-sm flex flex-col gap-1">
          <div className="flex items-center justify-between text-[13px] text-[#5C403C]">
            <span className="font-medium">{t.total_expense}</span>
            <span className="font-mono text-[12px] text-[#B91C1C] tabular-nums">
              {totals.expenseCount} {t.items_unit}
            </span>
          </div>
          <p className="font-headline text-[26px] leading-[34px] font-bold text-[#B91C1C] tabular-nums">
            {formatBaht(totals.expense)}
          </p>
        </div>

        <div className="bg-white border border-[#E5BDB8] rounded-2xl p-5 shadow-sm flex flex-col gap-1">
          <div className="flex items-center justify-between text-[13px] text-[#5C403C]">
            <span className="font-medium">{t.net_profit}</span>
            <span className="font-mono text-[12px] text-[#5C403C] tabular-nums">
              {transactions.length} {t.items_unit}
            </span>
          </div>
          <p
            className={`font-headline text-[26px] leading-[34px] font-bold tabular-nums ${
              totals.net >= 0 ? 'text-[#281715]' : 'text-[#B91C1C]'
            }`}
          >
            {totals.net < 0 ? '-' : ''}
            {formatBaht(Math.abs(totals.net))}
          </p>
        </div>
      </section>

      {/* Main Split: Entry Form + Breakdown / History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Add Entry Form */}
        <section className="lg:col-span-4 bg-white border border-[#E5BDB8] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <h3 className="font-headline text-[18px] leading-[26px] font-semibold text-[#281715]">
            {t.add_tx_title}
          </h3>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-[#FFF0EE] border border-[#E5BDB8]">
              <button
                type="button"
                onClick={() => handleTypeSwitch('income')}
                className={`py-2 rounded-md font-label text-[14px] font-semibold transition-colors ${
                  txType === 'income'
                    ? 'bg-[#15803D] text-white shadow-sm'
                    : 'text-[#5C403C] hover:text-[#281715]'
                }`}
              >
                {t.tx_type_income}
              </button>
              <button
                type="button"
                onClick={() => handleTypeSwitch('expense')}
                className={`py-2 rounded-md font-label text-[14px] font-semibold transition-colors ${
                  txType === 'expense'
                    ? 'bg-[#B91C1C] text-white shadow-sm'
                    : 'text-[#5C403C] hover:text-[#281715]'
                }`}
              >
                {t.tx_type_expense}
              </button>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[13px] font-medium text-[#5C403C]">{t.tx_date}</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full rounded-md border border-[#E5BDB8] bg-white px-3 py-2 font-mono text-[14px] text-[#281715] focus:border-[#A1000C] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[13px] font-medium text-[#5C403C]">
                {t.tx_category}
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-md border border-[#E5BDB8] bg-white px-3 py-2 font-body text-[14px] text-[#281715] focus:border-[#A1000C] focus:outline-none"
              >
                {activeCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[13px] font-medium text-[#5C403C]">
                {t.tx_amount}
              </span>
              <input
                type="number"
                min={1}
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                required
                className="w-full rounded-md border border-[#E5BDB8] bg-white px-3 py-2 font-mono text-[16px] font-medium text-[#281715] tabular-nums focus:border-[#A1000C] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[13px] font-medium text-[#5C403C]">{t.tx_note}</span>
              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={t.tx_note_placeholder}
                className="w-full rounded-md border border-[#E5BDB8] bg-white px-3 py-2 font-body text-[14px] text-[#281715] placeholder:text-[#906F6B] focus:border-[#A1000C] focus:outline-none resize-none"
              />
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-[#A1000C] text-white font-label text-[14px] font-semibold hover:bg-[#C81E1E] transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                add_circle
              </span>
              <span>{t.tx_submit}</span>
            </button>
          </form>

          {/* Category Breakdown */}
          {categoryBreakdown.length > 0 && (
            <div className="pt-4 border-t border-[#E5BDB8] flex flex-col gap-3">
              <h4 className="font-label text-[13px] font-semibold text-[#5C403C]">
                {t.breakdown_title}
              </h4>
              <div className="flex flex-col gap-2.5">
                {categoryBreakdown.map((item) => {
                  const pct = Math.round((item.total / maxBreakdown) * 100);
                  return (
                    <div key={`${item.type}-${item.category}`} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="text-[#281715] truncate pr-2">{item.category}</span>
                        <span
                          className={`font-mono font-medium tabular-nums shrink-0 ${
                            item.type === 'income' ? 'text-[#15803D]' : 'text-[#B91C1C]'
                          }`}
                        >
                          {item.type === 'income' ? '+' : '-'}
                          {formatBaht(item.total)}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#FFF0EE] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            item.type === 'income' ? 'bg-[#15803D]' : 'bg-[#B91C1C]'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Right: Transaction History Table */}
        <section className="lg:col-span-8 bg-white border border-[#E5BDB8] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-headline text-[18px] leading-[26px] font-semibold text-[#281715]">
              {t.tx_history}
            </h3>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <span
                  className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-[#906F6B] text-[18px]"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.tx_search_placeholder}
                  className="w-52 rounded-md border border-[#E5BDB8] bg-white pl-8 pr-3 py-1.5 text-[13px] text-[#281715] placeholder:text-[#906F6B] focus:border-[#A1000C] focus:outline-none"
                />
              </div>

              <div className="inline-flex items-center p-0.5 rounded-lg bg-[#FFF0EE] border border-[#E5BDB8]">
                {(['all', 'income', 'expense'] as const).map((typeOpt) => {
                  const label =
                    typeOpt === 'all'
                      ? t.tx_filter_all
                      : typeOpt === 'income'
                      ? t.tx_type_income
                      : t.tx_type_expense;
                  return (
                    <button
                      key={typeOpt}
                      type="button"
                      onClick={() => setFilterType(typeOpt)}
                      className={`px-3 py-1 rounded-md text-[12px] font-semibold whitespace-nowrap transition-colors ${
                        filterType === typeOpt
                          ? 'bg-[#A1000C] text-white'
                          : 'text-[#5C403C] hover:text-[#281715]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {filteredTransactions.length === 0 ? (
            <div className="py-12 text-center text-[#5C403C] border border-dashed border-[#E5BDB8] rounded-xl">
              <span className="material-symbols-outlined text-3xl text-[#906F6B]" aria-hidden="true">
                receipt_long
              </span>
              <p className="mt-2 font-body text-[14px]">{t.empty_ledger}</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5BDB8] text-[12px] font-semibold text-[#5C403C]">
                    <th className="py-2.5 pr-3 whitespace-nowrap">{t.col_date}</th>
                    <th className="py-2.5 px-3 whitespace-nowrap">{t.col_type}</th>
                    <th className="py-2.5 px-3 whitespace-nowrap">{t.col_category}</th>
                    <th className="py-2.5 px-3">{t.col_note}</th>
                    <th className="py-2.5 px-3 text-right whitespace-nowrap">{t.col_amount}</th>
                    <th className="py-2.5 pl-3 text-right whitespace-nowrap">{t.col_action}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FFE9E6] text-[14px]">
                  {filteredTransactions.map((tx) => {
                    const isIncome = tx.type === 'income';
                    return (
                      <tr key={tx.id} className="hover:bg-[#FFF8F7] transition-colors">
                        <td className="py-3 pr-3 font-mono text-[13px] text-[#5C403C] whitespace-nowrap tabular-nums">
                          {tx.date}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span
                            className={`text-[13px] font-semibold ${
                              isIncome ? 'text-[#15803D]' : 'text-[#B91C1C]'
                            }`}
                          >
                            {isIncome
                              ? lang === 'en'
                                ? 'Income'
                                : lang === 'my'
                                ? 'ဝင်ငွေ'
                                : 'รายรับ'
                              : lang === 'en'
                              ? 'Expense'
                              : lang === 'my'
                              ? 'ထွက်ငွေ'
                              : 'รายจ่าย'}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-medium text-[#281715] whitespace-nowrap">
                          {tx.category}
                        </td>
                        <td className="py-3 px-3 text-[#5C403C] max-w-[260px] truncate" title={tx.note}>
                          {tx.note}
                        </td>
                        <td
                          className={`py-3 px-3 text-right font-mono font-semibold whitespace-nowrap tabular-nums ${
                            isIncome ? 'text-[#15803D]' : 'text-[#B91C1C]'
                          }`}
                        >
                          {isIncome ? '+' : '-'}
                          {formatBaht(tx.amount)}
                        </td>
                        <td className="py-3 pl-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onDeleteTransaction(tx.id)}
                            aria-label="ลบรายการ"
                            className="p-1.5 rounded-md text-[#906F6B] hover:text-[#BA1A1A] hover:bg-[#FFE9E6] transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                              delete
                            </span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
