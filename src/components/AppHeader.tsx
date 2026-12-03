import React from 'react';
import { BRAND_LOGO_URL } from '../data/catalog';
import { TranslationDict } from '../data/i18n';
import { AppTab, Language } from '../types';
import { ResilientImage } from './ResilientImage';

interface AppHeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onOpenWorkspace: () => void;
  t: TranslationDict;
  cartCountKg: number;
  quotationsCount: number;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  lang,
  onChangeLang,
  activeTab,
  onSelectTab,
  onOpenWorkspace,
  t,
  cartCountKg,
  quotationsCount,
}) => {
  const tabs: { id: AppTab; icon: string; label: string; count?: string }[] = [
    { id: 'ledger', icon: 'analytics', label: t.tab_ledger },
    {
      id: 'catalog',
      icon: 'shopping_cart',
      label: t.tab_catalog,
      count: cartCountKg > 0 ? `${cartCountKg}` : undefined,
    },
    { id: 'builder', icon: 'description', label: t.tab_builder },
    {
      id: 'qlist',
      icon: 'folder_open',
      label: t.tab_qlist,
      count: quotationsCount > 0 ? `${quotationsCount}` : undefined,
    },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#A1000C] text-white shadow-sm no-print">
      <div className="h-1 bg-[#FDC425] w-full" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 min-w-0">
          <ResilientImage
            src={BRAND_LOGO_URL}
            alt={t.brand_title}
            fallbackIcon="storefront"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-[#FDC425] shrink-0 bg-white"
          />
          <div className="min-w-0">
            <h1 className="font-headline text-[16px] leading-[24px] font-semibold text-white truncate">
              {t.brand_title}
            </h1>
            <p className="font-body text-[12px] leading-[16px] font-medium text-white/90 truncate">
              {t.brand_subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div
            className="inline-flex items-center bg-[#C81E1E] rounded-md p-0.5 border border-[#FDC425]/40"
            role="group"
            aria-label="Language"
          >
            {(['th', 'en', 'my'] as Language[]).map((code) => {
              const label = code === 'th' ? 'ไทย' : code === 'en' ? 'EN' : 'မြန်မာ';
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-2 py-1 rounded-[4px] font-label text-[12px] leading-[16px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-[#FDC425] text-[#251A00]'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenWorkspace}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#C81E1E] text-white border border-[#FDC425]/40 font-label text-[12px] leading-[16px] font-medium hover:bg-white/15 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[16px] text-[#FDC425]" aria-hidden="true">
              hard_drive
            </span>
            <span>{t.local_saved}</span>
          </button>

          <button
            type="button"
            onClick={onOpenWorkspace}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-[#FDC425] text-[#251A00] font-label text-[14px] leading-[20px] font-semibold hover:brightness-95 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              account_circle
            </span>
            <span className="hidden sm:inline">{t.account_btn}</span>
            <span className="sm:hidden">ข้อมูล</span>
          </button>
        </div>
      </div>

      {/* Main App Navigation Tabs */}
      <nav
        aria-label="เมนูหลัก"
        className="bg-white border-b border-[#E5BDB8] text-[#281715]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center gap-1 overflow-x-auto">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-3.5 border-b-2 font-label text-[14px] leading-[20px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'border-[#A1000C] text-[#A1000C]'
                    : 'border-transparent text-[#5C403C] hover:text-[#A1000C]'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
                {tab.count && (
                  <span
                    className={`ml-1 text-[12px] font-mono tabular-nums ${
                      isActive ? 'text-[#A1000C]' : 'text-[#906F6B]'
                    }`}
                  >
                    ({tab.count})
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
};
