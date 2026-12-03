import React, { useRef, useState } from 'react';
import { Language, LedgerTransaction, Quotation } from '../types';

interface WorkspaceModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  transactions: LedgerTransaction[];
  quotations: Quotation[];
  onImportBackup: (data: { transactions?: LedgerTransaction[]; quotations?: Quotation[] }) => void;
  onResetDemo: () => void;
}

export const WorkspaceModal: React.FC<WorkspaceModalProps> = ({
  open,
  onClose,
  lang,
  transactions,
  quotations,
  onImportBackup,
  onResetDemo,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const title =
    lang === 'th'
      ? 'จัดการข้อมูล & สำรองไฟล์ (บันทึกในเครื่อง)'
      : lang === 'en'
      ? 'Workspace Data & Local Backup'
      : 'ဒေတာစီမံခန့်ခွဲမှု & အရန်သိမ်းဆည်းမှု';

  const subtitle =
    lang === 'th'
      ? 'ข้อมูลรายรับ-รายจ่าย และใบเสนอราคาถูกบันทึกอัตโนมัติในเบราว์เซอร์ของคุณ'
      : lang === 'en'
      ? 'All ledger entries and quotations are persisted locally in your browser'
      : 'စာရင်းများနှင့် ဈေးနှုန်းလွှာများကို စက်ထဲတွင် အလိုအလျောက် သိမ်းဆည်းထားပါသည်';

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      company: 'Kai Nam Chok Co., Ltd.',
      transactions,
      quotations,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `knc-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        onImportBackup({
          transactions: Array.isArray(parsed.transactions) ? parsed.transactions : undefined,
          quotations: Array.isArray(parsed.quotations) ? parsed.quotations : undefined,
        });
        onClose();
      } catch {
        // Invalid file ignored
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="workspace-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white border border-[#E5BDB8] p-6 shadow-xl flex flex-col gap-5">
        <header className="flex items-start justify-between gap-4">
          <div>
            <h2 id="workspace-modal-title" className="font-headline text-[20px] leading-[28px] font-semibold text-[#281715]">
              {title}
            </h2>
            <p className="font-body text-[14px] leading-[21px] text-[#5C403C] mt-1">
              {subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center bg-[#FFE9E6] text-[#5C403C] hover:bg-[#FFE2DE] shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">close</span>
          </button>
        </header>

        <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-[#FFF0EE] border border-[#E5BDB8]">
          <div>
            <p className="text-[12px] font-medium text-[#5C403C]">
              {lang === 'th' ? 'รายการรับ-จ่าย' : lang === 'en' ? 'Ledger Entries' : 'စာရင်းမှတ်တမ်း'}
            </p>
            <p className="font-mono text-[20px] font-semibold text-[#281715] tabular-nums mt-0.5">
              {transactions.length}
            </p>
          </div>
          <div>
            <p className="text-[12px] font-medium text-[#5C403C]">
              {lang === 'th' ? 'ใบเสนอราคาที่บันทึก' : lang === 'en' ? 'Saved Quotations' : 'ဈေးနှုန်းလွှာများ'}
            </p>
            <p className="font-mono text-[20px] font-semibold text-[#281715] tabular-nums mt-0.5">
              {quotations.length}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={handleExportJson}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#A1000C] text-white font-label text-[14px] font-semibold hover:bg-[#C81E1E] transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">download</span>
            <span>
              {lang === 'th' ? 'ดาวน์โหลดไฟล์สำรอง (.json)' : lang === 'en' ? 'Download Backup (.json)' : 'အရန်ဖိုင်ဒေါင်းလုဒ် (.json)'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#FDC425] text-[#251A00] font-label text-[14px] font-semibold hover:brightness-95 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">upload_file</span>
            <span>
              {lang === 'th' ? 'นำเข้าไฟล์สำรอง (.json)' : lang === 'en' ? 'Restore from Backup (.json)' : 'အရန်ဖိုင်ပြန်လည်တင်သွင်းမည်'}
            </span>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>

        <div className="pt-3 border-t border-[#E5BDB8] flex items-center justify-between gap-3">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="text-[13px] font-medium text-[#BA1A1A] hover:underline"
            >
              {lang === 'th' ? 'รีเซ็ตเป็นข้อมูลตัวอย่างเริ่มต้น' : lang === 'en' ? 'Reset to initial sample data' : 'မူလနမူနာဒေတာသို့ ပြန်ပြောင်းမည်'}
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetDemo();
                  setConfirmReset(false);
                  onClose();
                }}
                className="px-3 py-1.5 rounded-md bg-[#BA1A1A] text-white text-[12px] font-semibold"
              >
                {lang === 'th' ? 'ยืนยันรีเซ็ต' : 'Confirm Reset'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-md bg-[#FFE9E6] text-[#281715] text-[12px] font-medium"
              >
                {lang === 'th' ? 'ยกเลิก' : 'Cancel'}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-md bg-[#FFE9E6] text-[#281715] font-label text-[14px] font-semibold hover:bg-[#FFE2DE]"
          >
            {lang === 'th' ? 'ปิด' : lang === 'en' ? 'Close' : 'ပိတ်မည်'}
          </button>
        </div>
      </div>
    </div>
  );
};
