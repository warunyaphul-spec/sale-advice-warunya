import { Language } from '../types';

export interface TranslationDict {
  brand_title: string;
  brand_subtitle: string;
  local_saved: string;
  account_btn: string;
  tab_ledger: string;
  tab_catalog: string;
  tab_builder: string;
  tab_qlist: string;

  // Catalog
  cat_heading: string;
  cat_subheading: string;
  selected_prefix: string;
  kg_unit: string;
  promo_heading: string;
  promo_count: string;
  search_placeholder: string;
  cat_all: string;
  cat_breast: string;
  cat_wing: string;
  cat_leg: string;
  cat_other: string;
  protein_prefix: string;
  per_kg: string;
  cart_title: string;
  cart_clear: string;
  cart_empty: string;
  cart_promo_banner: string;
  cart_total_weight: string;
  cart_subtotal: string;
  cart_discount: string;
  cart_total_amount: string;
  cart_save_income: string;
  cart_to_quote: string;
  no_products_found: string;

  // Ledger
  ledger_heading: string;
  ledger_subheading: string;
  total_income: string;
  total_expense: string;
  net_profit: string;
  items_unit: string;
  add_tx_title: string;
  tx_type_income: string;
  tx_type_expense: string;
  tx_date: string;
  tx_category: string;
  tx_amount: string;
  tx_note: string;
  tx_note_placeholder: string;
  tx_submit: string;
  tx_history: string;
  tx_search_placeholder: string;
  tx_filter_all: string;
  export_csv: string;
  col_date: string;
  col_type: string;
  col_category: string;
  col_note: string;
  col_amount: string;
  col_action: string;
  empty_ledger: string;
  breakdown_title: string;

  // Quotation Builder
  builder_heading: string;
  builder_subheading: string;
  pull_from_cart: string;
  qt_no: string;
  qt_issue_date: string;
  qt_valid_until: string;
  qt_customer_name: string;
  qt_customer_phone: string;
  qt_customer_tax: string;
  qt_customer_address: string;
  qt_items_title: string;
  qt_add_product: string;
  qt_add_custom: string;
  qt_include_vat: string;
  qt_notes: string;
  qt_save: string;
  qt_print: string;
  qt_preview_title: string;
  qt_bill_to: string;
  qt_sig_seller: string;
  qt_sig_buyer: string;

  // Quotation List
  qlist_heading: string;
  qlist_subheading: string;
  qlist_new: string;
  qlist_search: string;
  status_all: string;
  status_pending: string;
  status_approved: string;
  status_billed: string;
  status_cancelled: string;
  action_view: string;
  action_edit: string;
  action_approve: string;
  action_record_income: string;
  action_delete: string;
  empty_quotations: string;
}

export const I18N: Record<Language, TranslationDict> = {
  th: {
    brand_title: 'บริษัท ไก่นำโชค จำกัด',
    brand_subtitle: 'ระบบบันทึกรายรับ-รายจ่าย · ซื้อสินค้า · ใบเสนอราคา',
    local_saved: 'บันทึกในเครื่อง',
    account_btn: 'จัดการข้อมูล & บัญชี',
    tab_ledger: 'สรุปยอด & บันทึกรายการ',
    tab_catalog: 'รายการสินค้าทั้งหมด',
    tab_builder: 'สร้างใบเสนอราคา',
    tab_qlist: 'ใบเสนอราคาทั้งหมด',

    cat_heading: 'รายการสินค้าชิ้นส่วนไก่นำโชคทั้งหมด (อ้างอิง price.jpeg)',
    cat_subheading: 'ไก่สดโปรตีนสูง 15 รายการ พร้อมราคาขายส่งจากใบเสนอราคา — ซื้อ 100 กก.+ ลด 5% · 200 กก.+ ลด 7%',
    selected_prefix: 'เลือกแล้ว',
    kg_unit: 'กก.',
    promo_heading: 'สินค้าแนะนำ & โปรโมชันพิเศษ',
    promo_count: '6 รายการยอดนิยม',
    search_placeholder: 'ค้นหาชื่อชิ้นส่วนไก่ หรือ รหัสสินค้า (01-15)...',
    cat_all: 'ทั้งหมด (15)',
    cat_breast: 'อก / สันใน',
    cat_wing: 'ปีกไก่',
    cat_leg: 'น่อง / สะโพก',
    cat_other: 'โครง / ขา / ข้อ',
    protein_prefix: 'โปรตีน',
    per_kg: '/ กก.',
    cart_title: 'สรุปคำสั่งซื้อสินค้า',
    cart_clear: 'ล้างตะกร้า',
    cart_empty: 'ยังไม่ได้เลือกสินค้า (+5 กก. เพื่อเพิ่ม)',
    cart_promo_banner: 'โปรโมชัน: 100 กก.+ ลด 5% · 200 กก.+ ลด 7%',
    cart_total_weight: 'น้ำหนักรวม',
    cart_subtotal: 'ราคาก่อนส่วนลด',
    cart_discount: 'ส่วนลดปริมาณ',
    cart_total_amount: 'ยอดรวมทั้งสิ้น',
    cart_save_income: 'บันทึกเป็นรายรับ',
    cart_to_quote: 'ไปหน้าสร้างใบเสนอราคา',
    no_products_found: 'ไม่พบสินค้าที่ตรงกับคำค้นหา',

    ledger_heading: 'สรุปยอดรายรับ-รายจ่าย & บันทึกรายการ',
    ledger_subheading: 'ติดตามกระแสเงินสดจากการขายชิ้นส่วนไก่สดและต้นทุนการดำเนินงานแบบเรียลไทม์',
    total_income: 'รายรับทั้งหมด',
    total_expense: 'รายจ่ายทั้งหมด',
    net_profit: 'กำไรสุทธิคงเหลือ',
    items_unit: 'รายการ',
    add_tx_title: 'บันทึกรายการใหม่',
    tx_type_income: 'รายรับ',
    tx_type_expense: 'รายจ่าย',
    tx_date: 'วันที่',
    tx_category: 'หมวดหมู่',
    tx_amount: 'จำนวนเงิน (บาท)',
    tx_note: 'รายละเอียด / ลูกค้า / หมายเหตุ',
    tx_note_placeholder: 'เช่น ขายส่งอกลอกหนัง 120 กก. ให้ร้านเจ๊พร',
    tx_submit: 'บันทึกรายการ',
    tx_history: 'ประวัติรายการรับ-จ่าย',
    tx_search_placeholder: 'ค้นหารายละเอียด หรือ หมวดหมู่...',
    tx_filter_all: 'ทั้งหมด',
    export_csv: 'ส่งออก CSV',
    col_date: 'วันที่',
    col_type: 'ประเภท',
    col_category: 'หมวดหมู่',
    col_note: 'รายละเอียด',
    col_amount: 'จำนวนเงิน',
    col_action: 'จัดการ',
    empty_ledger: 'ยังไม่มีรายการรับ-จ่ายในตัวกรองนี้',
    breakdown_title: 'สัดส่วนรายรับ-รายจ่ายตามหมวดหมู่',

    builder_heading: 'สร้างใบเสนอราคาขายส่ง',
    builder_subheading: 'จัดทำใบเสนอราคาชิ้นส่วนไก่นำโชค พร้อมคำนวณส่วนลดปริมาณอัตโนมัติและพิมพ์เอกสาร',
    pull_from_cart: 'ดึงรายการจากตะกร้าสินค้า',
    qt_no: 'เลขที่ใบเสนอราคา',
    qt_issue_date: 'วันที่ออกเอกสาร',
    qt_valid_until: 'ยืนราคาถึงวันที่',
    qt_customer_name: 'ชื่อลูกค้า / บริษัท',
    qt_customer_phone: 'เบอร์โทรศัพท์',
    qt_customer_tax: 'เลขประจำตัวผู้เสียภาษี (ถ้ามี)',
    qt_customer_address: 'ที่อยู่จัดส่ง',
    qt_items_title: 'รายการสินค้าในใบเสนอราคา',
    qt_add_product: '+ เพิ่มจากรายการสินค้า',
    qt_add_custom: '+ เพิ่มรายการกำหนดเอง',
    qt_include_vat: 'คำนวณภาษีมูลค่าเพิ่ม (VAT 7%)',
    qt_notes: 'เงื่อนไขการชำระเงินและจัดส่ง',
    qt_save: 'บันทึกใบเสนอราคา',
    qt_print: 'พิมพ์ / บันทึก PDF',
    qt_preview_title: 'ใบเสนอราคา (QUOTATION)',
    qt_bill_to: 'เสนอราคาให้แก่',
    qt_sig_seller: 'ผู้เสนอราคา / บริษัท ไก่นำโชค จำกัด',
    qt_sig_buyer: 'ผู้อนุมัติสั่งซื้อ',

    qlist_heading: 'ใบเสนอราคาทั้งหมด',
    qlist_subheading: 'จัดการสถานะ พิมพ์ซ้ำ หรือแปลงใบเสนอราคาที่อนุมัติแล้วเป็นรายรับในระบบ',
    qlist_new: 'สร้างใบเสนอราคาใหม่',
    qlist_search: 'ค้นหาเลขที่เอกสาร หรือ ชื่อลูกค้า...',
    status_all: 'ทั้งหมด',
    status_pending: 'รอลูกค้ายืนยัน',
    status_approved: 'อนุมัติแล้ว',
    status_billed: 'บันทึกเป็นรายรับแล้ว',
    status_cancelled: 'ยกเลิก',
    action_view: 'ดู / พิมพ์',
    action_edit: 'แก้ไข',
    action_approve: 'อนุมัติ',
    action_record_income: 'บันทึกเป็นรายรับ',
    action_delete: 'ลบ',
    empty_quotations: 'ยังไม่มีใบเสนอราคาในระบบ',
  },
  en: {
    brand_title: 'Kai Nam Chok Co., Ltd.',
    brand_subtitle: 'Income & Expense · Chicken Catalog · Quotation',
    local_saved: 'Saved Locally',
    account_btn: 'Workspace & Sync',
    tab_ledger: 'Summary & Ledger',
    tab_catalog: 'All Products',
    tab_builder: 'Create Quotation',
    tab_qlist: 'All Quotations',

    cat_heading: 'All Kai Nam Chok Poultry Products (price.jpeg)',
    cat_subheading: '15 high-protein fresh chicken cuts with wholesale prices — 100+ kg 5% off · 200+ kg 7% off',
    selected_prefix: 'Selected',
    kg_unit: 'kg',
    promo_heading: 'Featured & Promotional Products',
    promo_count: '6 Popular Items',
    search_placeholder: 'Search chicken cut name or code (01-15)...',
    cat_all: 'All (15)',
    cat_breast: 'Breast / Tender',
    cat_wing: 'Wings',
    cat_leg: 'Legs / Thighs',
    cat_other: 'Carcass / Feet',
    protein_prefix: 'Protein',
    per_kg: '/ kg',
    cart_title: 'Order Summary',
    cart_clear: 'Clear',
    cart_empty: 'No items selected (+5 kg to add)',
    cart_promo_banner: 'Volume Promo: 100+ kg 5% off · 200+ kg 7% off',
    cart_total_weight: 'Total Weight',
    cart_subtotal: 'Subtotal',
    cart_discount: 'Volume Discount',
    cart_total_amount: 'Net Total',
    cart_save_income: 'Record as Income',
    cart_to_quote: 'Go to Quotation',
    no_products_found: 'No products match your search',

    ledger_heading: 'Financial Summary & Ledger',
    ledger_subheading: 'Track wholesale poultry sales revenue and operating expenses in real time',
    total_income: 'Total Income',
    total_expense: 'Total Expenses',
    net_profit: 'Net Balance',
    items_unit: 'entries',
    add_tx_title: 'Record New Entry',
    tx_type_income: 'Income',
    tx_type_expense: 'Expense',
    tx_date: 'Date',
    tx_category: 'Category',
    tx_amount: 'Amount (THB)',
    tx_note: 'Description / Customer / Note',
    tx_note_placeholder: 'e.g. Wholesale Skinless Breast 120 kg to Jae Porn',
    tx_submit: 'Save Entry',
    tx_history: 'Transaction History',
    tx_search_placeholder: 'Search description or category...',
    tx_filter_all: 'All',
    export_csv: 'Export CSV',
    col_date: 'Date',
    col_type: 'Type',
    col_category: 'Category',
    col_note: 'Description',
    col_amount: 'Amount',
    col_action: 'Actions',
    empty_ledger: 'No ledger entries match the current filter',
    breakdown_title: 'Category Breakdown',

    builder_heading: 'Create Wholesale Quotation',
    builder_subheading: 'Build itemized poultry quotations with automatic volume discounts and print-ready preview',
    pull_from_cart: 'Import from Order Cart',
    qt_no: 'Quotation No.',
    qt_issue_date: 'Issue Date',
    qt_valid_until: 'Valid Until',
    qt_customer_name: 'Customer / Company Name',
    qt_customer_phone: 'Phone Number',
    qt_customer_tax: 'Tax ID (Optional)',
    qt_customer_address: 'Delivery Address',
    qt_items_title: 'Quotation Line Items',
    qt_add_product: '+ Add Catalog Cut',
    qt_add_custom: '+ Add Custom Item',
    qt_include_vat: 'Include VAT (7%)',
    qt_notes: 'Payment & Delivery Terms',
    qt_save: 'Save Quotation',
    qt_print: 'Print / Save PDF',
    qt_preview_title: 'QUOTATION',
    qt_bill_to: 'Bill To',
    qt_sig_seller: 'Authorized Seller · Kai Nam Chok Co., Ltd.',
    qt_sig_buyer: 'Customer Approval',

    qlist_heading: 'All Quotations',
    qlist_subheading: 'Manage quotation status, reprint documents, or convert approved quotes directly to income',
    qlist_new: 'New Quotation',
    qlist_search: 'Search quotation number or customer...',
    status_all: 'All',
    status_pending: 'Pending',
    status_approved: 'Approved',
    status_billed: 'Recorded as Income',
    status_cancelled: 'Cancelled',
    action_view: 'View / Print',
    action_edit: 'Edit',
    action_approve: 'Approve',
    action_record_income: 'Record Income',
    action_delete: 'Delete',
    empty_quotations: 'No quotations saved yet',
  },
  my: {
    brand_title: 'ကုမ္ပဏီ ကိုင်နမ်ချုတ် လီမိတက်',
    brand_subtitle: 'ဝင်ငွေ/ထွက်ငွေ · ကြက်သားမှာယူရန် · ဈေးနှုန်းလွှာ',
    local_saved: 'စက်ထဲတွင်သိမ်းဆည်းထားသည်',
    account_btn: 'ဒေတာ & အကောင့်',
    tab_ledger: 'အနှစ်ချုပ် & စာရင်းသွင်းရန်',
    tab_catalog: 'ကုန်ပစ္စည်းများအားလုံး',
    tab_builder: 'ဈေးနှုန်းလွှာပြုလုပ်ရန်',
    tab_qlist: 'ဈေးနှုန်းလွှာများအားလုံး',

    cat_heading: 'ကိုင်နမ်ချုတ် ကြက်သားအစိတ်အပိုင်းများ (price.jpeg)',
    cat_subheading: 'ပရိုတင်းမြင့် ကြက်သား ၁၅ မျိုး — ၁၀၀ ကီလို+ ၅% လျှော့ · ၂၀၀ ကီလို+ ၇% လျှော့',
    selected_prefix: 'ရွေးချယ်ပြီး',
    kg_unit: 'ကီလို',
    promo_heading: 'အထူးပရိုမိုးရှင်း ကုန်ပစ္စည်းများ',
    promo_count: 'လူကြိုက်များ ၆ မျိုး',
    search_placeholder: 'ကြက်သားအမည် သို့မဟုတ် ကုဒ် (01-15) ရှာဖွေရန်...',
    cat_all: 'အားလုံး (15)',
    cat_breast: 'ရင်ပုံ / အတွင်းသား',
    cat_wing: 'ကြက်တောင်ပံ',
    cat_leg: 'ကြက်ပေါင် / တင်ပါး',
    cat_other: 'အရိုး / ခြေထောက်',
    protein_prefix: 'ပရိုတင်း',
    per_kg: '/ ကီလို',
    cart_title: 'မှာယူမှုအနှစ်ချုပ်',
    cart_clear: 'ရှင်းလင်းရန်',
    cart_empty: 'ကုန်ပစ္စည်းမရွေးရသေးပါ (+5 ကီလို နှိပ်ပါ)',
    cart_promo_banner: 'ပရိုမိုးရှင်း: ၁၀၀ ကီလို+ ၅% လျှော့ · ၂၀၀ ကီလို+ ၇% လျှော့',
    cart_total_weight: 'စုစုပေါင်းအလေးချိန်',
    cart_subtotal: 'လျှော့ဈေးမတိုင်မီ',
    cart_discount: 'အလေးချိန်လျှော့ဈေး',
    cart_total_amount: 'စုစုပေါင်းငွေ',
    cart_save_income: 'ဝင်ငွေအဖြစ်သိမ်းမည်',
    cart_to_quote: 'ဈေးနှုန်းလွှာသို့သွားရန်',
    no_products_found: 'ရှာဖွေမှုနှင့်ကိုက်ညီသော ကုန်ပစ္စည်းမရှိပါ',

    ledger_heading: 'ဝင်ငွေ/ထွက်ငွေ အနှစ်ချုပ်',
    ledger_subheading: 'ကြက်သားလက်ကားရောင်းချမှု ဝင်ငွေနှင့် ကုန်ကျစရိတ်များကို စီမံခန့်ခွဲပါ',
    total_income: 'စုစုပေါင်းဝင်ငွေ',
    total_expense: 'စုစုပေါင်းထွက်ငွေ',
    net_profit: 'အသားတင်အမြတ်',
    items_unit: 'ခု',
    add_tx_title: 'စာရင်းအသစ်ထည့်ရန်',
    tx_type_income: 'ဝင်ငွေ',
    tx_type_expense: 'ထွက်ငွေ',
    tx_date: 'ရက်စွဲ',
    tx_category: 'အမျိုးအစား',
    tx_amount: 'ငွေပမာဏ (ဘတ်)',
    tx_note: 'အသေးစိတ် / ဖောက်သည်',
    tx_note_placeholder: 'ဥပမာ - ရင်ပုံသား ၁၂၀ ကီလို ရောင်းချခြင်း',
    tx_submit: 'စာရင်းသိမ်းမည်',
    tx_history: 'ဝင်ငွေ/ထွက်ငွေ မှတ်တမ်း',
    tx_search_placeholder: 'အသေးစိတ် ရှာဖွေရန်...',
    tx_filter_all: 'အားလုံး',
    export_csv: 'CSV ထုတ်ယူရန်',
    col_date: 'ရက်စွဲ',
    col_type: 'အမျိုးအစား',
    col_category: 'ကဏ္ဍ',
    col_note: 'အသေးစိတ်',
    col_amount: 'ငွေပမာဏ',
    col_action: 'စီမံရန်',
    empty_ledger: 'စာရင်းမှတ်တမ်း မရှိသေးပါ',
    breakdown_title: 'ကဏ္ဍအလိုက် ခွဲခြမ်းစိတ်ဖြာမှု',

    builder_heading: 'လက်ကား ဈေးနှုန်းလွှာပြုလုပ်ရန်',
    builder_subheading: 'အလေးချိန်လျှော့ဈေး အလိုအလျောက်တွက်ချက်မှုဖြင့် ဈေးနှုန်းလွှာဖန်တီးပါ',
    pull_from_cart: 'ခြင်းတောင်းမှ ကုန်ပစ္စည်းယူမည်',
    qt_no: 'ဈေးနှုန်းလွှာအမှတ်',
    qt_issue_date: 'ထုတ်ပေးသည့်ရက်စွဲ',
    qt_valid_until: 'သက်တမ်းကုန်ဆုံးရက်',
    qt_customer_name: 'ဖောက်သည် / ကုမ္ပဏီအမည်',
    qt_customer_phone: 'ဖုန်းနံပါတ်',
    qt_customer_tax: 'အခွန်နံပါတ် (ရှိလျှင်)',
    qt_customer_address: 'ပို့ဆောင်မည့်လိပ်စာ',
    qt_items_title: 'ကုန်ပစ္စည်းစာရင်း',
    qt_add_product: '+ ကုန်ပစ္စည်းထည့်ရန်',
    qt_add_custom: '+ အခြားစာရင်းထည့်ရန်',
    qt_include_vat: 'VAT 7% ထည့်တွက်မည်',
    qt_notes: 'ငွေပေးချေမှုနှင့် ပို့ဆောင်မှုစည်းကမ်း',
    qt_save: 'ဈေးနှုန်းလွှာသိမ်းမည်',
    qt_print: 'ပုံနှိပ်မည် / PDF',
    qt_preview_title: 'ဈေးနှုန်းလွှာ (QUOTATION)',
    qt_bill_to: 'ဖောက်သည်',
    qt_sig_seller: 'ရောင်းချသူ · Kai Nam Chok Co., Ltd.',
    qt_sig_buyer: 'ဝယ်ယူသူ အတည်ပြုချက်',

    qlist_heading: 'ဈေးနှုန်းလွှာများအားလုံး',
    qlist_subheading: 'ဈေးနှုန်းလွှာအခြေအနေများကို စီမံခန့်ခွဲပြီး ဝင်ငွေအဖြစ်ပြောင်းလဲပါ',
    qlist_new: 'ဈေးနှုန်းလွှာအသစ်',
    qlist_search: 'စာရွက်စာတမ်းနံပါတ် သို့မဟုတ် ဖောက်သည်ရှာရန်...',
    status_all: 'အားလုံး',
    status_pending: 'အတည်ပြုချက်စောင့်ဆိုင်းနေ',
    status_approved: 'အတည်ပြုပြီး',
    status_billed: 'ဝင်ငွေစာရင်းသွင်းပြီး',
    status_cancelled: 'ပယ်ဖျက်ပြီး',
    action_view: 'ကြည့် / ပုံနှိပ်',
    action_edit: 'ပြင်ဆင်',
    action_approve: 'အတည်ပြု',
    action_record_income: 'ဝင်ငွေသွင်း',
    action_delete: 'ဖျက်',
    empty_quotations: 'ဈေးနှုန်းလွှာ မရှိသေးပါ',
  },
};
