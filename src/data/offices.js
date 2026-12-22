// DEMO DATA — replace with real offices before launch.
export const OFFICES = [
  { id: 'alex', name: { en: 'Alexandria Shipping & Customs', ar: 'الإسكندرية للشحن والتخليص' }, country: 'Egypt', port: 'Alexandria Port', services: ['Import', 'Export'] },
  { id: 'nile', name: { en: 'Nile Customs', ar: 'النيل للتخليص الجمركي' }, country: 'Egypt', port: 'Safaga Port', services: ['Import', 'Export'] },
  { id: 'damietta', name: { en: 'Damietta Customs Office', ar: 'مكتب دمياط للتخليص' }, country: 'Egypt', port: 'Damietta Port', services: ['Import', 'Export'] },
  { id: 'portsaid', name: { en: 'Port Said Customs Office', ar: 'مكتب بورسعيد للتخليص' }, country: 'Egypt', port: 'Port Said Port', services: ['Import', 'Export'] },
  { id: 'sokhna', name: { en: 'Sokhna Customs Office', ar: 'مكتب السخنة للتخليص' }, country: 'Egypt', port: 'Ain Sokhna Port', services: ['Import'] },
  // Cross-border office — shown with an explanation, not as an Egyptian office.
  { id: 'jeddah', name: { en: 'Jeddah Customs Clearance Office', ar: 'مكتب جدة للتخليص الجمركي' }, country: 'Saudi Arabia', port: 'Jeddah Islamic Port', services: ['Import', 'Export'], crossBorder: true },
]

export const PORTS = ['Alexandria', 'Damietta', 'Port Said', 'Ain Sokhna', 'Safaga']
