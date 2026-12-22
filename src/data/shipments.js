// DEMO DATA — replace with real shipments before launch.
export const TRACKING_STAGES = [
  { en: 'Contract requested', ar: 'تم طلب العقد' },
  { en: 'Contract approved', ar: 'تمت الموافقة على العقد' },
  { en: 'Documents uploaded', ar: 'تم رفع المستندات' },
  { en: 'Customs clearance', ar: 'التخليص الجمركي' },
  { en: 'Loaded / departed', ar: 'تم التحميل / الإبحار' },
  { en: 'Arrived at port', ar: 'وصلت إلى الميناء' },
  { en: 'Delivered', ar: 'تم التسليم' },
]

export const INITIAL_SHIPMENTS = [
  { id: 'SL-2041', name: 'Electronics — Alexandria', kind: 'Import', officeId: 'alex', from: 'Shanghai', to: 'Alexandria', stage: 4, status: 'Customs clearance' },
  { id: 'SL-2042', name: 'Textiles — Damietta', kind: 'Export', officeId: 'damietta', from: 'Damietta', to: 'Rotterdam', stage: 5, status: 'Loaded / departed' },
]

export const INITIAL_CONTRACTS = [
  { id: 'C-101', shipmentId: 'SL-2041', shipmentName: 'Electronics — Alexandria', officeId: 'alex', kind: 'Import', status: 'Approved' },
  { id: 'C-102', shipmentId: 'SL-2042', shipmentName: 'Textiles — Damietta', officeId: 'damietta', kind: 'Export', status: 'Pending' },
  { id: 'C-103', shipmentId: null, shipmentName: 'Furniture — Port Said', officeId: 'portsaid', kind: 'Import', status: 'Pending' },
]

export const QUOTES = [
  { id: 'Q-1', agency: { en: 'Global Lines', ar: 'جلوبال لاينز' }, ship: 'MV Ocean Wave', sail: '2026-12-18', transit: '16 days', price: 86400 },
  { id: 'Q-2', agency: { en: 'Med Sea Shipping', ar: 'البحر المتوسط للشحن' }, ship: 'MV Nile Star', sail: '2026-12-20', transit: '19 days', price: 79900 },
  { id: 'Q-3', agency: { en: 'Delta Freight', ar: 'دلتا للشحن' }, ship: 'MV Delta One', sail: '2026-12-22', transit: '14 days', price: 94200 },
]

export const REQUIRED_DOCS = [
  'Commercial Invoice',
  'Packing List',
  'Bill of Lading',
  'Certificate of Origin',
  'Customs Declaration',
]
