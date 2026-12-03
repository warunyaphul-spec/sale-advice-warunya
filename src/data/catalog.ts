import { CutProduct, PromoProduct } from '../types';

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDWIno9ArOQLE0-sf311Bas8iXAzW4JYerLtyC4FiowVC6Q4OtgF2dSJD0yf0-2pv4t2z4GeekMV2DjMSwPPZe2jhw-grpOVnwO5Ty8uTgvCLdyJSJX2pqj6iQAZp7YOC530Wjttoaz3MsJmqNBpAVEi36Qkc_sWoavcHjzo03sQ-nvCQrFJMoqRomHGjSGtjyJrZdl7p6IUrUyPG7Fst3iLdts7roBREXeS5lDIMZZXklER6F59wG08j80';

export const PRICE_SHEET_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAK8Zul68Peo1mNdkpEmM2GIJL9op0AQOO7WA_tg_uRlnZ4cYZHqciBshB3quZAi0e2bK4Uj_5vVLr-zdKotuihtU8k5BMvStbazCzHMqkuPkfjf0M3_DgXK1z6dgANz4BqQ9MS9gVfRf11bLkZ5bJIcN7MmcTWOCmCGgi8Z6tRsHwS2SoR28mwid1ZFf213aDsNCNsY6bVnNkwlDmjckHZb3nxA_XSWCeeBOyZvBwjVxOtelQjBt-z83yo';

export const PROMO_PRODUCTS: PromoProduct[] = [
  {
    code: 'P1',
    th: 'ไก่ขุนไหว้เจ้าแช่แข็ง',
    en: 'Whole Frozen Chicken w/ Giblet',
    my: 'အေးခဲကြက်တစ်ကောင်လုံး',
    badge: 'พิเศษ 85.- (ปกติ 89.-)',
    badgeEn: 'Promo 85.- (Reg. 89.-)',
    badgeMy: 'အထူး 85.- (ပုံမှန် 89.-)',
    price: 85,
    pack: 'ขายส่ง/กก.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrA6kCzkO0hyC3hDaF00Y2l4HNxHjofw5n8_Og8OYudMZ1a6bgqrYbKmIkuD9wXzJrQow3rd8kHRyt5fuW4VSowEc22rl79VArRSqTny1wAm17sVtJRRsiDbbGUFPvdxVxJqocfp5LWlaRh-VH0uaJgur_mnMnmIdN_iDm21TRj74TL-NasmhGKVh3DhkeWILxChfDR4b8Hw8Dbp8J8q5YLTtoYdfZfH3l9kK6zAmDMOgsbCKdVtX-B7IQCk',
  },
  {
    code: 'P2',
    th: 'เครื่องในผ่าคัดใหญ่',
    en: 'Cleaned Large Chicken Giblets',
    my: 'ကြက်အတွင်းကလီစာအကြီး',
    badge: 'โปรโมชัน 65.- (ปกติ 75.-)',
    badgeEn: 'Promo 65.- (Reg. 75.-)',
    badgeMy: 'ပရိုမိုးရှင်း 65.- (ပုံမှန် 75.-)',
    price: 65,
    pack: 'ขายส่ง/กก.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAdk9VdGztkWK4-L53eqTITlNZG2kYFuAMzZEIdjs9RxFVzTG8F7E0w1-sHXMSH_VsUz997Zz9iDO0i_gLXjkl5VC9Q-ZVyPgPxRXjbmbLr--C4zZ87OqbTCKfhmSeAfY0qyIa3QTa6V1gWOyBUJ_0TeA-qDGvCocrl7GqrQrPCY_Nyop90QqhjZkvB7f45E4mYoyqO5SeKOjg1t1cq6XR8zkRNI3TXmozNFFE9hqR5iBzJIFhzTH0aP0ml',
  },
  {
    code: 'P3',
    th: 'สะโพกไก่เนื้อมาตรฐานสากล',
    en: 'Premium Chicken Thigh',
    my: 'ကြက်တင်ပါးသားသန့်',
    badge: 'สะอาด มาตรฐานสากล',
    badgeEn: 'Clean · Global Standard',
    badgeMy: 'သန့်ရှင်း · နိုင်ငံတကာအဆင့်',
    price: 93,
    pack: '5 KG/ถุง',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBqmEfyyR-KL5_0wuCY3s8MQKxzrgvIWkbX4iH8Xnop1ZWp1rEIK1wjG8-MTPBOfdMwW2VQC_Ok7umlWcaQKqvk9GgrAPzcINOtIN-OdOOmDpL_QC9c6w83b38G35pP-q0E3dgvALS2pcbIGg_Hg1HoQ1NHXiZhmcLW-9jV3OAmUtckeRfn_kaZhy-ZT1fUWE_e1vjjo6ILp8rSKZvv4bXvh-KpSHZpBXi6UMm2x5o51wo_DV79nfD7CNKT',
  },
  {
    code: 'P4',
    th: 'ไก่ย่างเขาสวนกลาง (สูตรหมัก)',
    en: 'Khao Suan Kwang Grilled Chicken',
    my: 'ခေါ်ဆွန်ကွမ် ကြက်ကင်',
    badge: 'นุ่ม หนึบ หอมเครื่องเทศ',
    badgeEn: 'Tender · Spiced Recipe',
    badgeMy: 'နူးညံ့ · ဟင်းခတ်အမွှေးအကြိုင်',
    price: 135,
    pack: 'ขายส่ง/กก.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAR3Vq5oasKD95Z2ax2eqfQcYtczzJ5tXvUefac4B1CgQ_FWVZsDnL4P2FMvmkgC-4qfhxzU9nxc6Kt4rwTtaMa7RUhTawNgtuZOtpzpU28DhSGWU2zCo4JxhsW1vq9eWFMBvlZ7MEeg1LgkKUFodAC80-y2f7-D1LIDwkAXT9KrL46lkdpkZbwJGj75uy7bAHiJAH7wc6VX6HCekwhK9cQfWqFUH9yLxtOGTuRFt22ffWYmBjC3KjxeTla',
  },
  {
    code: 'P5',
    th: 'ไก่ย่างเขาสวนกวาง (GMP/ISO)',
    en: 'Khao Suan Kwang Chicken GMP/ISO',
    my: 'GMP/ISO ကြက်ကင်',
    badge: 'ฟาร์มปิด EVAP · GMP/ISO',
    badgeEn: 'EVAP Closed Farm · GMP/ISO',
    badgeMy: 'EVAP စနစ် · GMP/ISO',
    price: 135,
    pack: 'ขายส่ง/กก.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDjaiBSgFvdSeVhaNcY0J1x7KNS83x5BDbyIIhr1kZduPOiHyFsDnQdbyJy6S99xEpazD6tqDl_X3tBFChFKKeR4q-IXfe27glDAmdigUy9VmhogzQ6mGqSHuG40UQiulAo5iv7t4u1HhKw__QlfrBaplm7TYqjxQZvIUcOyQQ2u84e88oAY_1GeNiNUzUoo91-R5mkcLF_ibOXyarzMtef3rA7kbZrNR8s_Ii-0UyHZx6VkuBE4JNGcafb',
  },
  {
    code: 'P6',
    th: 'น่องติดสะโพกเลาะกระดูกหมักเครื่องเทศ',
    en: 'Marinated Boneless Leg Quarter',
    my: 'အရိုးထုတ်ပေါင်သားနှပ်',
    badge: 'พร้อมทอด · ลดต้นทุน',
    badgeEn: 'Ready to Fry · Cost-Saving',
    badgeMy: 'ကြော်ရန်အသင့် · ကုန်ကျစရိတ်သက်သာ',
    price: 105,
    pack: '5 KG/ถุง',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBpkrkKmZQp8-WVUyfYF-m4q9PbQJMcPjvWo22zKoMbmCm8s1WASuy5Z18JOue4O2peU-YgObQ7Jhd5Uvs5QDQNwvF88L3k4xN9iZ46IKhlz1cvOQS5qOl8k93cNp-1hVVM44kfQZwU8y0fSyJYvMjIguGViN06BD1TT4OO3itiiiDHLoYwYKgPv2pZbflIJbjAqczsyyVQxLqIgB11BpOlU3Yv2RKp60FhaIX9qarnis0jv0cT1E1VDyh_',
  },
];

export const PRODUCTS: CutProduct[] = [
  { code: '01', cat: 'breast', th: 'อกติดหนัง', en: 'Chicken Breast (Skin-On)', my: 'ရင်ပုံသား (အရေခွံပါ)', protein: 22, price: 74, pack: '5 KG/ถุง' },
  { code: '02', cat: 'breast', th: 'อกลอกหนัง', en: 'Skinless Chicken Breast', my: 'ရင်ပုံသား (အရေခွံမပါ)', protein: 24, price: 84, pack: '5 KG/ถุง' },
  { code: '03', cat: 'breast', th: 'สันใน', en: 'Chicken Tenderloin', my: 'အတွင်းသားနု', protein: 25, price: 89, pack: '5 KG/ถุง' },
  { code: '04', cat: 'wing', th: 'ปีกเต็ม', en: 'Whole Chicken Wing', my: 'ကြက်တောင်ပံအပြည့်', protein: 19, price: 90, pack: '5 KG/ถุง' },
  { code: '05', cat: 'wing', th: 'ปีกบน', en: 'Wing Drumette', my: 'တောင်ပံအရင်း', protein: 19, price: 79, pack: '5 KG/ถุง' },
  { code: '06', cat: 'wing', th: 'ปีกกลาง', en: 'Mid Joint Wing', my: 'တောင်ပံအလယ်', protein: 19, price: 123, pack: '5 KG/ถุง' },
  { code: '07', cat: 'wing', th: 'ปีกปลาย', en: 'Wing Tip', my: 'တောင်ပံအဖျား', protein: 17, price: 103, pack: '5 KG/ถุง' },
  { code: '08', cat: 'wing', th: 'ปลายปีก', en: 'Winglet Tip', my: 'တောင်ပံဖျားသေး', protein: 16, price: 17, pack: '5 KG/ถุง' },
  { code: '09', cat: 'leg', th: 'น่องติดสะโพก', en: 'Chicken Leg Quarter', my: 'ပေါင်နှင့်တင်ပါးတွဲ', protein: 19, price: 87, pack: '5 KG/ถุง' },
  { code: '10', cat: 'leg', th: 'น่อง', en: 'Chicken Drumstick', my: 'ကြက်ပေါင်', protein: 19, price: 82, pack: '5 KG/ถุง' },
  { code: '11', cat: 'leg', th: 'สะโพก', en: 'Chicken Thigh', my: 'ကြက်တင်ပါး', protein: 18, price: 93, pack: '5 KG/ถุง' },
  { code: '12', cat: 'other', th: 'โครง', en: 'Chicken Carcass / Frame', my: 'ကြက်ရိုးကိုယ်ထည်', protein: 15, price: 20, pack: '5 KG/ถุง' },
  { code: '13', cat: 'other', th: 'ขาซี (A/AA)', en: 'Chicken Feet Grade A/AA', my: 'ကြက်ခြေထောက် (A/AA)', protein: 18, price: 47, pack: '5 KG/ถุง' },
  { code: '14', cat: 'other', th: 'ข้อ (สั้น/เต็ม)', en: 'Chicken Knee Cartilage', my: 'ကြက်အဆစ်', protein: 16, price: 57, pack: '5 KG/ถุง' },
  { code: '15', cat: 'other', th: 'ขาบี', en: 'Chicken Feet Grade B', my: 'ကြက်ခြေထောက် (B)', protein: 19, price: 58, pack: '5 KG/ถุง' },
];

export function findProductByCode(code: string): PromoProduct | CutProduct | undefined {
  return PRODUCTS.find((x) => x.code === code) || PROMO_PRODUCTS.find((x) => x.code === code);
}

export function getVolumeDiscountRate(totalKg: number): number {
  if (totalKg >= 200) return 0.07;
  if (totalKg >= 100) return 0.05;
  return 0;
}

export function formatBaht(num: number): string {
  return (
    '฿' +
    Number(num || 0).toLocaleString('th-TH', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })
  );
}
