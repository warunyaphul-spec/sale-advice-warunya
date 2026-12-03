import React, { useMemo, useState } from 'react';
import {
  findProductByCode,
  formatBaht,
  getVolumeDiscountRate,
  PRODUCTS,
  PROMO_PRODUCTS,
} from '../data/catalog';
import { TranslationDict } from '../data/i18n';
import { CartMap, Language, ProductCategory } from '../types';
import { ResilientImage } from './ResilientImage';

interface CatalogViewProps {
  lang: Language;
  t: TranslationDict;
  cart: CartMap;
  onUpdateCart: (code: string, deltaKg: number) => void;
  onSetCartQty: (code: string, qtyKg: number) => void;
  onClearCart: () => void;
  onCheckoutToIncome: () => void;
  onGoToQuotation: () => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  lang,
  t,
  cart,
  onUpdateCart,
  onSetCartQty,
  onClearCart,
  onCheckoutToIncome,
  onGoToQuotation,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [catFilter, setCatFilter] = useState<ProductCategory>('all');
  const [showPriceSheetModal, setShowPriceSheetModal] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCat = catFilter === 'all' || p.cat === catFilter;
      const matchQ =
        !q ||
        p.th.toLowerCase().includes(q) ||
        p.en.toLowerCase().includes(q) ||
        p.my.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [searchQuery, catFilter]);

  const cartSummary = useMemo(() => {
    const keys = Object.keys(cart).filter((k) => cart[k] > 0);
    let totalKg = 0;
    let subtotal = 0;
    const items = keys
      .map((code) => {
        const product = findProductByCode(code);
        if (!product) return null;
        const kg = cart[code];
        const lineTotal = kg * product.price;
        totalKg += kg;
        subtotal += lineTotal;
        return {
          code,
          name: product[lang] || product.th,
          kg,
          price: product.price,
          lineTotal,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const rate = getVolumeDiscountRate(totalKg);
    const discountAmt = Math.round(subtotal * rate);
    const netTotal = subtotal - discountAmt;

    return { items, totalKg, subtotal, rate, discountAmt, netTotal };
  }, [cart, lang]);

  const categories: { id: ProductCategory; label: string }[] = [
    { id: 'all', label: t.cat_all },
    { id: 'breast', label: t.cat_breast },
    { id: 'wing', label: t.cat_wing },
    { id: 'leg', label: t.cat_leg },
    { id: 'other', label: t.cat_other },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Catalog Hero Banner */}
      <section className="bg-white border border-[#E5BDB8] rounded-2xl p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={() => setShowPriceSheetModal(true)}
            className="group w-16 h-20 rounded-xl border border-[#E5BDB8] bg-[#FFF0EE] overflow-hidden shrink-0 flex flex-col items-center justify-between p-1.5 hover:border-[#A1000C] focus-visible:outline-2 focus-visible:outline-[#A1000C] transition-colors"
            title="ดูใบราคาอ้างอิง"
          >
            <div className="w-full h-2.5 rounded-sm bg-[#A1000C] flex items-center justify-center">
              <span className="text-[7px] font-bold text-[#FDC425] tracking-wider">PRICE</span>
            </div>
            <div className="w-full flex flex-col gap-1 px-0.5">
              <div className="h-1 w-full rounded bg-[#E5BDB8]" />
              <div className="h-1 w-4/5 rounded bg-[#E5BDB8]" />
              <div className="h-1 w-full rounded bg-[#E5BDB8]" />
              <div className="h-1 w-3/4 rounded bg-[#E5BDB8]" />
            </div>
            <span className="text-[9px] font-semibold text-[#A1000C] group-hover:underline">
              15 รายการ
            </span>
          </button>
          <div className="min-w-0">
            <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-[#281715]">
              {t.cat_heading}
            </h2>
            <p className="font-body text-[14px] leading-[21px] text-[#5C403C] mt-0.5">
              {t.cat_subheading}
            </p>
          </div>
        </div>
        <div className="px-4 py-1.5 rounded-lg bg-[#FDC425] text-[#251A00] font-label text-[14px] font-semibold tabular-nums whitespace-nowrap shrink-0">
          {t.selected_prefix} {cartSummary.totalKg.toLocaleString('th-TH')} {t.kg_unit}
        </div>
      </section>

      {/* Featured Promotional Products (6 items from product-1..6) */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-headline text-[18px] leading-[26px] font-semibold text-[#281715]">
            {t.promo_heading}
          </h2>
          <span className="text-[13px] font-medium text-[#785A00] whitespace-nowrap">
            {t.promo_count}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {PROMO_PRODUCTS.map((p) => {
            const qty = cart[p.code] || 0;
            const pName = p[lang] || p.th;
            const promoNote = lang === 'en' ? p.badgeEn : lang === 'my' ? p.badgeMy : p.badge;

            return (
              <article
                key={p.code}
                className="h-full bg-white border border-[#E5BDB8] rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:-translate-y-0.5 transition-transform duration-150"
              >
                <div className="aspect-[4/3] w-full bg-[#FFF0EE] overflow-hidden">
                  <ResilientImage
                    src={p.img}
                    alt={pName}
                    fallbackLabel={pName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex flex-col justify-between gap-3 flex-1">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2 text-[12px] leading-[16px]">
                      <span className="font-mono font-semibold text-[#785A00]">
                        {p.code}
                      </span>
                      <span className="font-medium text-[#A1000C] truncate">
                        {promoNote}
                      </span>
                    </div>
                    <h3 className="font-title text-[16px] leading-[24px] font-semibold text-[#281715]">
                      {pName}
                    </h3>
                    <p className="font-headline text-[18px] leading-[26px] font-semibold text-[#A1000C] tabular-nums">
                      ฿{p.price}{' '}
                      <span className="font-body text-[12px] font-normal text-[#5C403C]">
                        {t.per_kg}
                      </span>
                    </p>
                  </div>

                  <footer className="flex items-center justify-between gap-2 pt-2.5 border-t border-[#E5BDB8]">
                    <button
                      type="button"
                      onClick={() => onUpdateCart(p.code, -5)}
                      disabled={qty === 0}
                      className="w-10 h-9 rounded-md bg-[#FFE9E6] text-[#281715] font-label text-[14px] font-semibold hover:bg-[#FFE2DE] disabled:opacity-40 transition-colors"
                    >
                      -5
                    </button>
                    <input
                      type="number"
                      min={0}
                      step={1}
                      value={qty}
                      aria-label={`${pName} (${t.kg_unit})`}
                      onChange={(e) => onSetCartQty(p.code, Math.max(0, Number(e.target.value) || 0))}
                      className="w-20 text-center rounded-md border border-transparent hover:border-[#E5BDB8] focus:border-[#A1000C] focus:outline-none py-1 font-mono text-[14px] font-medium text-[#281715] tabular-nums bg-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => onUpdateCart(p.code, 5)}
                      className="w-10 h-9 rounded-md bg-[#A1000C] text-white font-label text-[14px] font-semibold hover:bg-[#C81E1E] transition-colors"
                    >
                      +5
                    </button>
                  </footer>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Search & Category Filter */}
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
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.search_placeholder}
            className="w-full rounded-md border border-[#E5BDB8] bg-white pl-10 pr-4 py-2 font-body text-[14px] text-[#281715] placeholder:text-[#906F6B] focus:border-[#A1000C] focus:outline-none focus:ring-1 focus:ring-[#A1000C]"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="หมวดหมู่สินค้า">
          {categories.map((c) => {
            const active = catFilter === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCatFilter(c.id)}
                className={`px-3.5 py-1.5 rounded-lg font-label text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'bg-[#A1000C] text-white'
                    : 'bg-[#FFE9E6] text-[#5C403C] hover:bg-[#FFE2DE]'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Products Grid (8 cols) + Sticky Order Cart (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filteredProducts.length === 0 ? (
            <div className="sm:col-span-2 md:col-span-3 bg-white border border-[#E5BDB8] rounded-2xl p-8 text-center text-[#5C403C]">
              <span className="material-symbols-outlined text-3xl text-[#906F6B]" aria-hidden="true">
                search_off
              </span>
              <p className="mt-2 font-body text-[14px]">{t.no_products_found}</p>
            </div>
          ) : (
            filteredProducts.map((p) => {
              const qty = cart[p.code] || 0;
              const pName = p[lang] || p.th;

              return (
                <article
                  key={p.code}
                  className={`h-full bg-white border rounded-2xl p-4 flex flex-col justify-between gap-3 shadow-sm transition-colors ${
                    qty > 0 ? 'border-[#A1000C]/60 bg-[#FFFDFD]' : 'border-[#E5BDB8]'
                  }`}
                >
                  <header className="flex items-center justify-between gap-2 text-[12px] leading-[16px]">
                    <span className="font-mono font-semibold text-[#785A00]">
                      #{p.code}
                    </span>
                    <span className="font-medium text-[#5C403C]">
                      {t.protein_prefix} {p.protein}g
                    </span>
                  </header>

                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-[16px] leading-[24px] font-semibold text-[#281715]">
                      {pName}
                    </h3>
                    <p className="font-body text-[12px] leading-[16px] text-[#5C403C]">
                      {p.pack}
                    </p>
                    <p className="font-headline text-[18px] leading-[26px] font-semibold text-[#A1000C] tabular-nums mt-0.5">
                      ฿{p.price}{' '}
                      <span className="font-body text-[12px] font-normal text-[#5C403C]">
                        {t.per_kg}
                      </span>
                    </p>
                  </div>

                  <footer className="flex items-center justify-between gap-2 pt-2.5 border-t border-[#E5BDB8]">
                    <button
                      type="button"
                      onClick={() => onUpdateCart(p.code, -5)}
                      disabled={qty === 0}
                      className="w-10 h-9 rounded-md bg-[#FFE9E6] text-[#281715] font-label text-[14px] font-semibold hover:bg-[#FFE2DE] disabled:opacity-40 transition-colors"
                    >
                      -5
                    </button>
                    <div className="flex items-center gap-0.5">
                      <input
                        type="number"
                        min={0}
                        step={1}
                        value={qty}
                        aria-label={`${pName} (${t.kg_unit})`}
                        onChange={(e) =>
                          onSetCartQty(p.code, Math.max(0, Number(e.target.value) || 0))
                        }
                        className="w-12 text-right rounded border border-transparent hover:border-[#E5BDB8] focus:border-[#A1000C] focus:outline-none py-0.5 font-mono text-[14px] font-medium text-[#281715] tabular-nums bg-transparent"
                      />
                      <span className="font-mono text-[13px] text-[#5C403C]">{t.kg_unit}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onUpdateCart(p.code, 5)}
                      className="w-10 h-9 rounded-md bg-[#A1000C] text-white font-label text-[14px] font-semibold hover:bg-[#C81E1E] transition-colors"
                    >
                      +5
                    </button>
                  </footer>
                </article>
              );
            })
          )}
        </div>

        {/* Sticky Order Cart */}
        <aside className="lg:col-span-4 lg:sticky lg:top-32 bg-white border border-[#E5BDB8] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <header className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5BDB8]">
            <h3 className="font-headline text-[18px] leading-[26px] font-semibold text-[#281715]">
              {t.cart_title}
            </h3>
            {cartSummary.items.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="font-label text-[12px] font-semibold text-[#BA1A1A] hover:underline whitespace-nowrap"
              >
                {t.cart_clear}
              </button>
            )}
          </header>

          <div className="flex flex-col gap-2 max-h-64 overflow-y-auto pr-1">
            {cartSummary.items.length === 0 ? (
              <p className="font-body text-[14px] text-[#5C403C] py-4 text-center">
                {t.cart_empty}
              </p>
            ) : (
              cartSummary.items.map((item) => (
                <div
                  key={item.code}
                  className="flex items-center justify-between gap-2 text-[14px] py-1"
                >
                  <span className="font-body text-[#281715] truncate">
                    {item.name} ({item.kg} {t.kg_unit})
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono font-medium text-[#281715] tabular-nums">
                      {formatBaht(item.lineTotal)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSetCartQty(item.code, 0)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#906F6B] hover:text-[#BA1A1A]"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="px-3 py-2 rounded-md bg-[#FFF0EE] border border-[#FDC425] font-label text-[12px] font-medium text-[#281715]">
            {t.cart_promo_banner}
          </div>

          <div className="pt-3 border-t border-[#E5BDB8] flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-body text-[14px] text-[#5C403C]">{t.cart_total_weight}</span>
              <span className="font-mono text-[14px] font-medium text-[#281715] tabular-nums">
                {cartSummary.totalKg.toLocaleString('th-TH')} {t.kg_unit}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-body text-[14px] text-[#5C403C]">{t.cart_subtotal}</span>
              <span className="font-mono text-[14px] font-medium text-[#281715] tabular-nums">
                {formatBaht(cartSummary.subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-label text-[12px] font-medium text-[#A1000C]">
                {t.cart_discount} ({Math.round(cartSummary.rate * 100)}%)
              </span>
              <span className="font-mono text-[14px] font-medium text-[#A1000C] tabular-nums">
                -{formatBaht(cartSummary.discountAmt)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#E5BDB8]">
              <span className="font-label text-[14px] font-semibold text-[#281715]">
                {t.cart_total_amount}
              </span>
              <span className="font-headline text-[20px] font-semibold text-[#15803D] tabular-nums">
                {formatBaht(cartSummary.netTotal)}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-1">
            <button
              type="button"
              onClick={onCheckoutToIncome}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md bg-[#A1000C] text-white font-label text-[14px] font-semibold hover:bg-[#C81E1E] shadow-sm transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                point_of_sale
              </span>
              <span>{t.cart_save_income}</span>
            </button>
            <button
              type="button"
              onClick={onGoToQuotation}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-[#FDC425] text-[#251A00] font-label text-[14px] font-semibold hover:brightness-95 transition-all whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                description
              </span>
              <span>{t.cart_to_quote}</span>
            </button>
          </div>
        </aside>
      </div>

      {/* Wholesale Price Sheet Modal */}
      {showPriceSheetModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setShowPriceSheetModal(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-2xl p-6 border border-[#E5BDB8] shadow-2xl max-h-[85vh] flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-start justify-between gap-4 pb-3 border-b border-[#E5BDB8]">
              <div>
                <h3 className="font-headline text-[18px] font-bold text-[#A1000C]">
                  {t.cat_heading}
                </h3>
                <p className="text-[13px] text-[#5C403C] mt-0.5">{t.cat_subheading}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowPriceSheetModal(false)}
                aria-label="ปิดหน้าต่าง"
                className="w-9 h-9 rounded-full bg-[#FFE9E6] text-[#281715] inline-flex items-center justify-center shrink-0 hover:bg-[#FFE2DE]"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </header>

            <div className="overflow-y-auto pr-1">
              <table className="w-full text-left border-collapse text-[14px]">
                <thead>
                  <tr className="border-b border-[#E5BDB8] bg-[#FFF0EE] text-[12px] font-semibold text-[#5C403C]">
                    <th className="py-2 px-3">รหัส</th>
                    <th className="py-2 px-3">รายการชิ้นส่วนไก่</th>
                    <th className="py-2 px-3 text-right">โปรตีน</th>
                    <th className="py-2 px-3 text-right">ขนาดบรรจุ</th>
                    <th className="py-2 px-3 text-right">ราคาขายส่ง</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FFE9E6]">
                  {PRODUCTS.map((p) => (
                    <tr key={p.code} className="hover:bg-[#FFF8F7]">
                      <td className="py-2 px-3 font-mono font-semibold text-[#785A00]">#{p.code}</td>
                      <td className="py-2 px-3 font-medium text-[#281715]">{p[lang] || p.th}</td>
                      <td className="py-2 px-3 text-right font-mono text-[#5C403C] tabular-nums">
                        {p.protein}g
                      </td>
                      <td className="py-2 px-3 text-right text-[#5C403C]">{p.pack}</td>
                      <td className="py-2 px-3 text-right font-mono font-semibold text-[#A1000C] tabular-nums">
                        ฿{p.price} {t.per_kg}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
