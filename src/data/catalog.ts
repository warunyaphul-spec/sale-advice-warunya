import p1WholeChicken from '../assets/images/promo_whole_chicken_1796286396678.jpg';
import p2ChickenGiblets from '../assets/images/promo_chicken_giblets_1796286397389.jpg';
import p3ChickenThigh from '../assets/images/promo_chicken_thigh_1796286396525.jpg';
import p4GrilledChicken from '../assets/images/promo_grilled_chicken_1796286398911.jpg';
import p5EvapChicken from '../assets/images/promo_evap_chicken_1796286397328.jpg';
import p6BonelessLeg from '../assets/images/promo_boneless_leg_1796286398779.jpg';
import { CutProduct, PromoProduct } from '../types';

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
    img: p1WholeChicken,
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
    img: p2ChickenGiblets,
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
    img: p3ChickenThigh,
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
    img: p4GrilledChicken,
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
    img: p5EvapChicken,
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
    img: p6BonelessLeg,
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
