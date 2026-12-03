import React, { useMemo, useState } from 'react';
import { formatBaht } from '../data/catalog';
import { TranslationDict } from '../data/i18n';
import { Language, Quotation, QuotationStatus } from '../types';
import { calculateQuotationTotals } from '../utils/storage';

interface QuotationListViewProps {
  lang: Language;
  t: TranslationDict;
  quotations: Quotation[];
  onCreateNew: () => void;
  onEditQuotation: (q: Quotation) => void;
  onUpdateStatus: (id: string, status: QuotationStatus) => void;
  onRecordToIncome: (q: Quotation) => void;
  onDeleteQuotation: (id: string) => void;
}

export const QuotationListView: React.FC<QuotationListViewProps> = ({
  t,
  quotations,
  onCreateNew,
  onEditQuotation,
  onUpdateStatus,
  onRecordToIncome,
  onDeleteQuotation,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | QuotationStatus>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return quotations.filter((item) => {
      const matchStatus = statusFilter === 'all' || item.status === statusFilter;
      const matchQ =
        !q ||
        item.quotationNo.toLowerCase().includes(q) ||
        item.customerName.toLowerCase().includes(q) ||
        item.customerPhone.toLowerCase().includes(q);
      return matchStatus && matchQ;
    });
  }, [quotations, statusFilter, search]);

  const statusText = (s: QuotationStatus) => {
    switch (s) {
      case 'pending':
        return { label: t.status_pending, color: 'text-[#785A00]' };
      case 'approved':
        return { label: t.status_approved, color: 'text-[#00508B]' };
      case 'billed':
        return { label: t.status_billed, color: 'text-[#15803D]' };
      case 'cancelled':
        return { label: t.status_cancelled, color: 'text-[#BA1A1A]' };
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Banner */}
      <section className="bg-white border border-[#E5BDB8] rounded-2xl p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-[#281715]">
            {t.qlist_heading}
          </h2>
          <p className="font-body text-[14px] leading-[21px] text-[#5C403C] mt-0.5">
            {t.qlist_subheading}
          </p>
        </div>

        <button
          type="button"
          onClick={onCreateNew}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#A1000C] text-white font-label text-[14px] font-semibold hover:bg-[#C81E1E] whitespace-nowrap shrink-0 transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            add
          </span>
          <span>{t.qlist_new}</span>
        </button>
      </section>

      {/* Search & Status Filter */}
      <section className="bg-white border border-[#E5BDB8] rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[220px]">
          <span
            className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#906F6B] text-[20px]"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.qlist_search}
            className="w-full rounded-md border border-[#E5BDB8] bg-white pl-10 pr-4 py-2 font-body text-[14px] text-[#281715] placeholder:text-[#906F6B] focus:border-[#A1000C] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group">
          {(['all', 'pending', 'approved', 'billed', 'cancelled'] as const).map((st) => {
            const label =
              st === 'all'
                ? t.status_all
                : st === 'pending'
                ? t.status_pending
                : st === 'approved'
                ? t.status_approved
                : st === 'billed'
                ? t.status_billed
                : t.status_cancelled;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3.5 py-1.5 rounded-lg font-label text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  statusFilter === st
                    ? 'bg-[#A1000C] text-white'
                    : 'bg-[#FFE9E6] text-[#5C403C] hover:bg-[#FFE2DE]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Quotations List */}
      {filtered.length === 0 ? (
        <section className="bg-white border border-[#E5BDB8] rounded-2xl p-12 text-center shadow-sm">
          <span className="material-symbols-outlined text-4xl text-[#906F6B]" aria-hidden="true">
            folder_open
          </span>
          <p className="mt-2 font-body text-[15px] text-[#5C403C]">{t.empty_quotations}</p>
          <button
            type="button"
            onClick={onCreateNew}
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#A1000C] text-white font-label text-[14px] font-semibold hover:bg-[#C81E1E]"
          >
            <span>{t.qlist_new}</span>
          </button>
        </section>
      ) : (
        <section className="grid grid-cols-1 gap-4">
          {filtered.map((q) => {
            const totals = calculateQuotationTotals(q);
            const st = statusText(q.status);

            return (
              <article
                key={q.id}
                className="bg-white border border-[#E5BDB8] rounded-2xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4"
              >
                <div className="flex flex-col gap-1 min-w-[240px]">
                  <div className="flex flex-wrap items-center gap-2 text-[13px]">
                    <span className="font-mono font-semibold text-[#A1000C]">
                      {q.quotationNo}
                    </span>
                    <span aria-hidden="true" className="text-[#906F6B]">·</span>
                    <span className="font-mono text-[#5C403C] tabular-nums">{q.issueDate}</span>
                    <span aria-hidden="true" className="text-[#906F6B]">·</span>
                    <span className={`font-semibold ${st.color}`}>{st.label}</span>
                  </div>
                  <h3 className="font-title text-[16px] font-semibold text-[#281715]">
                    {q.customerName}
                  </h3>
                  <p className="text-[13px] text-[#5C403C]">
                    {q.items.length} รายการ ·{' '}
                    <span className="font-mono tabular-nums">
                      {totals.totalKg.toLocaleString('th-TH')} {t.kg_unit}
                    </span>
                    {totals.discountRate > 0 && (
                      <span> · ส่วนลด {Math.round(totals.discountRate * 100)}%</span>
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="text-right mr-2">
                    <p className="text-[11px] text-[#5C403C]">{t.cart_total_amount}</p>
                    <p className="font-headline text-[20px] font-bold text-[#15803D] tabular-nums">
                      {formatBaht(totals.netTotal)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onEditQuotation(q)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-[#FFE9E6] text-[#281715] font-label text-[13px] font-semibold hover:bg-[#FFE2DE] whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      visibility
                    </span>
                    <span>{t.action_view}</span>
                  </button>

                  {q.status === 'pending' && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(q.id, 'approved')}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-[#FDC425] text-[#251A00] font-label text-[13px] font-semibold hover:brightness-95 whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        check_circle
                      </span>
                      <span>{t.action_approve}</span>
                    </button>
                  )}

                  {(q.status === 'approved' || q.status === 'pending') && (
                    <button
                      type="button"
                      onClick={() => onRecordToIncome(q)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-[#15803D] text-white font-label text-[13px] font-semibold hover:opacity-95 whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        point_of_sale
                      </span>
                      <span>{t.action_record_income}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onDeleteQuotation(q.id)}
                    aria-label={t.action_delete}
                    className="p-2 rounded-md text-[#906F6B] hover:text-[#BA1A1A] hover:bg-[#FFE9E6] transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      delete
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
};
