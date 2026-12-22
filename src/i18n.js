// SeaLink — language.
// DEFAULT LANGUAGE IS ENGLISH. Change this one line to 'ar' to make Arabic the default.
// The header button switches between English (LTR) and Arabic (RTL).
export const DEFAULT_LANG = 'en'

export const STRINGS = {
  en: {
    tagline: 'Ship, Connect, Deliver',
    nav_home: 'Home',
    nav_offices: 'Offices',
    nav_track: 'Track Shipment',
    nav_new: 'New Shipment',
    nav_dashboard: 'Dashboard',
    nav_quotes: 'Quotes & Payment',
    nav_ports: 'Ports',
    nav_about: 'About',
    nav_contact: 'Contact',
    login: 'Log In',
    signup: 'Sign Up',
    logout: 'Log Out',
    hero_title: 'Your shipment, from factory to port gate — in one place.',
    hero_text:
      'SeaLink is the intermediary platform connecting importers and exporters with customs clearance offices, shipping agencies and Egyptian port management. One request, live tracking until delivery.',
    hero_cta1: 'Start a New Shipment',
    hero_cta2: 'Browse Customs Offices',
    search_offices: 'Search by office name',
    all_countries: 'All Countries',
    all_ports: 'All Ports',
    request_contract: 'Request a Contract',
    send_contract: 'Send Contract Request',
    track: 'Track',
    tracking_title: 'Track Your Shipment',
    tracking_ph: 'Enter tracking number, e.g. SL-2041',
    dashboard_client: 'Client Dashboard',
    dashboard_broker: 'Broker Dashboard',
    dashboard_agency: 'Agency Dashboard',
    dashboard_port: 'Port Dashboard',
    footer_note: 'Demo data — replace with real offices and contact details before launch.',
  },
  ar: {
    tagline: 'Ship, Connect, Deliver',
    nav_home: 'الرئيسية',
    nav_offices: 'المكاتب',
    nav_track: 'تتبع شحنة',
    nav_new: 'شحنة جديدة',
    nav_dashboard: 'لوحة التحكم',
    nav_quotes: 'الأسعار والدفع',
    nav_ports: 'الموانئ',
    nav_about: 'من نحن',
    nav_contact: 'تواصل معنا',
    login: 'تسجيل الدخول',
    signup: 'إنشاء حساب',
    logout: 'تسجيل الخروج',
    hero_title: 'شحنتك من المصنع لباب الميناء… في مكان واحد.',
    hero_text:
      'SeaLink منصة وسيطة بتجمع المستوردين والمصدّرين مع مكاتب التخليص الجمركي والتوكيلات الملاحية وإدارات الموانئ المصرية — طلب واحد، وتتبّع لحظة بلحظة لحد التسليم.',
    hero_cta1: 'ابدأ شحنة جديدة',
    hero_cta2: 'تصفّح مكاتب التخليص',
    search_offices: 'ابحث باسم المكتب',
    all_countries: 'كل الدول',
    all_ports: 'كل الموانئ',
    request_contract: 'طلب عقد',
    send_contract: 'إرسال طلب العقد',
    track: 'تتبع',
    tracking_title: 'تتبّع شحنتك',
    tracking_ph: 'اكتب رقم التتبع، مثال SL-2041',
    dashboard_client: 'لوحة تحكم العميل',
    dashboard_broker: 'لوحة تحكم المخلّص',
    dashboard_agency: 'لوحة تحكم التوكيل',
    dashboard_port: 'لوحة تحكم الميناء',
    footer_note: 'بيانات توضيحية — استبدلها بالبيانات الحقيقية قبل الإطلاق.',
  },
}

export function t(lang, key) {
  return (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key
}
