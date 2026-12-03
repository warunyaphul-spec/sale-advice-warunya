import React, { useMemo, useState } from 'react';
import { BRAND_LOGO_URL, formatBaht, PRODUCTS, PROMO_PRODUCTS } from '../data/catalog';
import { TranslationDict } from '../data/i18n';
import { Language, Quotation, QuotationLineItem } from '../types';
import { calculateQuotationTotals } from '../utils/storage';
import { ResilientImage } from './ResilientImage';

interface QuotationBuilderViewProps {
  lang: Language;
  t: TranslationDict;
  draft: Quotation;
  onChangeDraft: (next: Quotation) => void;
  onSaveQuotation: (q: Quotation) => void;
  onImportFromCart: () => void;
  cartHasItems: boolean;
}

export const QuotationBuilderView: React.FC<QuotationBuilderViewProps> = ({
  lang,
  t,
  draft,
  onChangeDraft,
  onSaveQuotation,
  onImportFromCart,
  cartHasItems,
}) => {
  const [selectedCatalogCode, setSelectedCatalogCode] = useState<string>('02');

  const allCatalogOptions = useMemo(() => {
    const cuts = PRODUCTS.map((p) => ({
      code: p.code,
      name: p[lang] || p.th,
      price: p.price,
    }));
    const promos = PROMO_PRODUCTS.map((p) => ({
      code: p.code,
      name: p[lang] || p.th,
      price: p.price,
    }));
    return [...cuts, ...promos];
  }, [lang]);

  const totals = useMemo(() => calculateQuotationTotals(draft), [draft]);

  const updateField = <K extends keyof Quotation>(field: K, value: Quotation[K]) => {
    onChangeDraft({ ...draft, [field]: value });
  };

  const handleAddCatalogItem = () => {
    const found = allCatalogOptions.find((x) => x.code === selectedCatalogCode);
    if (!found) return;
    const existingIdx = draft.items.findIndex((i) => i.code === found.code);
    if (existingIdx >= 0) {
      const updated = draft.items.map((item, idx) =>
        idx === existingIdx ? { ...item, qtyKg: item.qtyKg + 10 } : item
      );
      updateField('items', updated);
    } else {
      const newItem: QuotationLineItem = {
        id: 'qi-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        code: found.code,
        name: found.name,
        qtyKg: 20,
        unitPrice: found.price,
      };
      updateField('items', [...draft.items, newItem]);
    }
  };

  const handleAddCustomItem = () => {
    const newItem: QuotationLineItem = {
      id: 'qi-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      code: 'CUSTOM',
      name: lang === 'en' ? 'Special Delivery / Custom Cut' : 'รายการสินค้าเพิ่มเติม',
      qtyKg: 10,
      unitPrice: 80,
    };
    updateField('items', [...draft.items, newItem]);
  };

  const updateItem = (id: string, patch: Partial<QuotationLineItem>) => {
    updateField(
      'items',
      draft.items.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const removeItem = (id: string) => {
    updateField(
      'items',
      draft.items.filter((item) => item.id !== id)
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveQuotation(draft);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Top Banner */}
      <section className="bg-white border border-[#E5BDB8] rounded-2xl p-6 shadow-sm flex flex-wrap items-center justify-between gap-4 no-print">
        <div>
          <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-[#281715]">
            {t.builder_heading}
          </h2>
          <p className="font-body text-[14px] leading-[21px] text-[#5C403C] mt-0.5">
            {t.builder_subheading}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {cartHasItems && (
            <button
              type="button"
              onClick={onImportFromCart}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#FFF0EE] border border-[#E5BDB8] text-[#A1000C] font-label text-[13px] font-semibold hover:bg-[#FFE2DE] whitespace-nowrap transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                shopping_cart_checkout
              </span>
              <span>{t.pull_from_cart}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#FDC425] text-[#251A00] font-label text-[14px] font-semibold hover:brightness-95 whitespace-nowrap transition-all"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              print
            </span>
            <span>{t.qt_print}</span>
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Quotation Form Editor */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-white border border-[#E5BDB8] rounded-2xl p-6 shadow-sm flex flex-col gap-4 no-print"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1 sm:col-span-2">
              <span className="font-label text-[13px] font-medium text-[#5C403C]">{t.qt_no}</span>
              <input
                type="text"
                value={draft.quotationNo}
                onChange={(e) => updateField('quotationNo', e.target.value)}
                required
                className="w-full rounded-md border border-[#E5BDB8] px-3 py-2 font-mono text-[14px] text-[#281715] focus:border-[#A1000C] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[13px] font-medium text-[#5C403C]">
                {t.qt_issue_date}
              </span>
              <input
                type="date"
                value={draft.issueDate}
                onChange={(e) => updateField('issueDate', e.target.value)}
                required
                className="w-full rounded-md border border-[#E5BDB8] px-3 py-2 font-mono text-[13px] text-[#281715] focus:border-[#A1000C] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[13px] font-medium text-[#5C403C]">
                {t.qt_valid_until}
              </span>
              <input
                type="date"
                value={draft.validUntil}
                onChange={(e) => updateField('validUntil', e.target.value)}
                required
                className="w-full rounded-md border border-[#E5BDB8] px-3 py-2 font-mono text-[13px] text-[#281715] focus:border-[#A1000C] focus:outline-none"
              />
            </label>
          </div>

          <div className="pt-3 border-t border-[#E5BDB8] flex flex-col gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-label text-[13px] font-medium text-[#5C403C]">
                {t.qt_customer_name}
              </span>
              <input
                type="text"
                value={draft.customerName}
                onChange={(e) => updateField('customerName', e.target.value)}
                placeholder="เช่น ร้านข้าวมันไก่เจ๊พร / โรงแรม..."
                required
                className="w-full rounded-md border border-[#E5BDB8] px-3 py-2 font-body text-[14px] text-[#281715] focus:border-[#A1000C] focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-[13px] font-medium text-[#5C403C]">
                  {t.qt_customer_phone}
                </span>
                <input
                  type="text"
                  value={draft.customerPhone}
                  onChange={(e) => updateField('customerPhone', e.target.value)}
                  placeholder="08x-xxx-xxxx"
                  className="w-full rounded-md border border-[#E5BDB8] px-3 py-2 font-mono text-[13px] text-[#281715] focus:border-[#A1000C] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-[13px] font-medium text-[#5C403C]">
                  {t.qt_customer_tax}
                </span>
                <input
                  type="text"
                  value={draft.customerTaxId}
                  onChange={(e) => updateField('customerTaxId', e.target.value)}
                  placeholder="13 หลัก (ถ้ามี)"
                  className="w-full rounded-md border border-[#E5BDB8] px-3 py-2 font-mono text-[13px] text-[#281715] focus:border-[#A1000C] focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[13px] font-medium text-[#5C403C]">
                {t.qt_customer_address}
              </span>
              <textarea
                rows={2}
                value={draft.customerAddress}
                onChange={(e) => updateField('customerAddress', e.target.value)}
                className="w-full rounded-md border border-[#E5BDB8] px-3 py-2 font-body text-[13px] text-[#281715] focus:border-[#A1000C] focus:outline-none resize-none"
              />
            </label>
          </div>

          {/* Add Product Line Items */}
          <div className="pt-3 border-t border-[#E5BDB8] flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-label text-[14px] font-semibold text-[#281715]">
                {t.qt_items_title}
              </span>
              <button
                type="button"
                onClick={handleAddCustomItem}
                className="text-[12px] font-semibold text-[#A1000C] hover:underline"
              >
                {t.qt_add_custom}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={selectedCatalogCode}
                onChange={(e) => setSelectedCatalogCode(e.target.value)}
                className="flex-1 rounded-md border border-[#E5BDB8] bg-white px-3 py-2 font-body text-[13px] text-[#281715] focus:border-[#A1000C] focus:outline-none"
              >
                {allCatalogOptions.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    [{opt.code}] {opt.name} (฿{opt.price}/กก.)
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAddCatalogItem}
                className="px-3.5 py-2 rounded-md bg-[#FFE9E6] text-[#A1000C] font-label text-[13px] font-semibold hover:bg-[#FFE2DE] whitespace-nowrap shrink-0"
              >
                {t.qt_add_product}
              </button>
            </div>

            <div className="flex flex-col gap-2 max-h-60 overflow-y-auto pr-1">
              {draft.items.map((item) => (
                <div
                  key={item.id}
                  className="p-2.5 rounded-lg bg-[#FFF8F7] border border-[#E5BDB8] flex flex-col gap-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => updateItem(item.id, { name: e.target.value })}
                      className="flex-1 rounded border border-[#E5BDB8] bg-white px-2 py-1 text-[13px] text-[#281715]"
                    />
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label="ลบรายการสินค้า"
                      className="p-1 text-[#906F6B] hover:text-[#BA1A1A]"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex items-center justify-between gap-1 text-[12px] text-[#5C403C]">
                      <span>{t.kg_unit}</span>
                      <input
                        type="number"
                        min={1}
                        value={item.qtyKg}
                        onChange={(e) =>
                          updateItem(item.id, { qtyKg: Math.max(0, Number(e.target.value) || 0) })
                        }
                        className="w-20 rounded border border-[#E5BDB8] bg-white px-2 py-1 text-right font-mono text-[13px] tabular-nums text-[#281715]"
                      />
                    </label>
                    <label className="flex items-center justify-between gap-1 text-[12px] text-[#5C403C]">
                      <span>฿/{t.kg_unit}</span>
                      <input
                        type="number"
                        min={0}
                        value={item.unitPrice}
                        onChange={(e) =>
                          updateItem(item.id, {
                            unitPrice: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="w-20 rounded border border-[#E5BDB8] bg-white px-2 py-1 text-right font-mono text-[13px] tabular-nums text-[#281715]"
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2 pt-2 cursor-pointer">
            <input
              type="checkbox"
              checked={draft.includeVat}
              onChange={(e) => updateField('includeVat', e.target.checked)}
              className="w-4 h-4 rounded border-[#E5BDB8] text-[#A1000C] focus:ring-[#A1000C]"
            />
            <span className="font-label text-[13px] font-medium text-[#281715]">
              {t.qt_include_vat}
            </span>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-[13px] font-medium text-[#5C403C]">{t.qt_notes}</span>
            <textarea
              rows={2}
              value={draft.notes}
              onChange={(e) => updateField('notes', e.target.value)}
              className="w-full rounded-md border border-[#E5BDB8] px-3 py-2 font-body text-[13px] text-[#281715] focus:border-[#A1000C] focus:outline-none resize-none"
            />
          </label>

          <button
            type="submit"
            disabled={draft.items.length === 0}
            className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md bg-[#A1000C] text-white font-label text-[14px] font-semibold hover:bg-[#C81E1E] disabled:opacity-50 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              save
            </span>
            <span>{t.qt_save}</span>
          </button>
        </form>

        {/* Right: Formal Print-Ready Quotation Sheet */}
        <section className="lg:col-span-7 bg-white border border-[#E5BDB8] rounded-2xl p-6 sm:p-8 shadow-sm print-sheet flex flex-col gap-6">
          {/* Document Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b-2 border-[#A1000C]">
            <div className="flex items-center gap-3">
              <ResilientImage
                src={BRAND_LOGO_URL}
                alt={t.brand_title}
                fallbackIcon="storefront"
                className="w-14 h-14 rounded-full object-cover border-2 border-[#FDC425] shrink-0"
              />
              <div>
                <h3 className="font-headline text-[18px] font-bold text-[#A1000C]">
                  บริษัท ไก่นำโชค จำกัด (Kai Nam Chok Co., Ltd.)
                </h3>
                <p className="text-[12px] text-[#5C403C]">
                  ศูนย์จำหน่ายชิ้นส่วนไก่สดคุณภาพมาตรฐาน GMP / ISO · จัดส่งรถห้องเย็น
                </p>
                <p className="text-[12px] text-[#5C403C]">
                  โทร. 02-199-8840 · เลขประจำตัวผู้เสียภาษี 0105561094218
                </p>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <p className="font-headline text-[20px] font-bold text-[#281715]">
                {t.qt_preview_title}
              </p>
              <p className="font-mono text-[13px] text-[#A1000C] font-semibold mt-0.5">
                {draft.quotationNo}
              </p>
              <p className="text-[12px] text-[#5C403C] font-mono tabular-nums mt-0.5">
                {t.qt_issue_date}: {draft.issueDate}
              </p>
              <p className="text-[12px] text-[#5C403C] font-mono tabular-nums">
                {t.qt_valid_until}: {draft.validUntil}
              </p>
            </div>
          </div>

          {/* Customer Info */}
          <div className="p-4 rounded-xl bg-[#FFF8F7] border border-[#E5BDB8] grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
            <div>
              <p className="text-[11px] font-semibold text-[#5C403C]">{t.qt_bill_to}</p>
              <p className="font-semibold text-[15px] text-[#281715] mt-0.5">
                {draft.customerName || '—'}
              </p>
              {draft.customerAddress && (
                <p className="text-[#5C403C] mt-0.5">{draft.customerAddress}</p>
              )}
            </div>
            <div className="sm:text-right flex flex-col justify-center gap-0.5">
              {draft.customerPhone && (
                <p className="text-[#281715] font-mono">โทร: {draft.customerPhone}</p>
              )}
              {draft.customerTaxId && (
                <p className="text-[#5C403C] font-mono">Tax ID: {draft.customerTaxId}</p>
              )}
            </div>
          </div>

          {/* Line Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5BDB8] bg-[#FFF0EE] text-[12px] font-semibold text-[#281715]">
                  <th className="py-2.5 px-3">#</th>
                  <th className="py-2.5 px-3">รายการสินค้า</th>
                  <th className="py-2.5 px-3 text-right">จำนวน ({t.kg_unit})</th>
                  <th className="py-2.5 px-3 text-right">ราคา/หน่วย</th>
                  <th className="py-2.5 px-3 text-right">รวมเงิน</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FFE9E6] text-[13px]">
                {draft.items.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-[#5C403C]">
                      กรุณาเพิ่มรายการสินค้าจากฝั่งซ้าย หรือดึงจากตะกร้าสินค้า
                    </td>
                  </tr>
                ) : (
                  draft.items.map((item, idx) => (
                    <tr key={item.id}>
                      <td className="py-2.5 px-3 font-mono text-[#5C403C] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-[#281715]">
                        <span className="font-mono text-[11px] text-[#785A00] mr-1.5">
                          [{item.code}]
                        </span>
                        {item.name}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#281715]">
                        {item.qtyKg.toLocaleString('th-TH')}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#5C403C]">
                        {formatBaht(item.unitPrice)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-semibold tabular-nums text-[#281715]">
                        {formatBaht(item.qtyKg * item.unitPrice)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Summary Totals */}
          <div className="flex flex-wrap items-end justify-between gap-4 pt-3 border-t border-[#E5BDB8]">
            <div className="max-w-sm text-[12px] text-[#5C403C]">
              <p className="font-semibold text-[#281715] mb-1">{t.qt_notes}</p>
              <p>{draft.notes || '—'}</p>
            </div>

            <div className="w-full sm:w-72 flex flex-col gap-1.5 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-[#5C403C]">{t.cart_total_weight}</span>
                <span className="font-mono tabular-nums text-[#281715]">
                  {totals.totalKg.toLocaleString('th-TH')} {t.kg_unit}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#5C403C]">{t.cart_subtotal}</span>
                <span className="font-mono tabular-nums text-[#281715]">
                  {formatBaht(totals.subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#A1000C]">
                <span>
                  {t.cart_discount} ({Math.round(totals.discountRate * 100)}%)
                </span>
                <span className="font-mono tabular-nums">-{formatBaht(totals.discountAmt)}</span>
              </div>
              {draft.includeVat && (
                <div className="flex items-center justify-between">
                  <span className="text-[#5C403C]">VAT 7%</span>
                  <span className="font-mono tabular-nums text-[#281715]">
                    {formatBaht(totals.vatAmt)}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between pt-2 border-t border-[#E5BDB8]">
                <span className="font-semibold text-[#281715] text-[15px]">
                  {t.cart_total_amount}
                </span>
                <span className="font-headline text-[20px] font-bold text-[#15803D] tabular-nums">
                  {formatBaht(totals.netTotal)}
                </span>
              </div>
            </div>
          </div>

          {/* Signature Footer */}
          <div className="grid grid-cols-2 gap-8 pt-6 mt-2 border-t border-dashed border-[#E5BDB8] text-center text-[12px] text-[#5C403C]">
            <div>
              <div className="h-10 border-b border-[#E5BDB8] w-44 mx-auto mb-1.5" />
              <p className="font-medium text-[#281715]">{t.qt_sig_seller}</p>
              <p className="font-mono text-[11px] mt-0.5">{draft.issueDate}</p>
            </div>
            <div>
              <div className="h-10 border-b border-[#E5BDB8] w-44 mx-auto mb-1.5" />
              <p className="font-medium text-[#281715]">{t.qt_sig_buyer}</p>
              <p className="text-[11px] mt-0.5">วันที่ ____ / ____ / ______</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
