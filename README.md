# SeaLink — React

مشروع React حقيقي (Vite + React + react-router-dom)، مش نموذج ومش JavaScript عادي.
اللغة الافتراضية: **إنجليزي (LTR)** — وفي زرار في الهيدر يبدّل للعربي (RTL).

## التشغيل في VS Code — 3 خطوات بس

1. **افتح الفولدر في VS Code:** افتح VS Code، اختار `File > Open Folder` واختار فولدر `sealink-react`.
2. **نزّل المكتبات:** افتح التيرمينال في VS Code (`Terminal > New Terminal`) واكتب:
   ```
   npm install
   ```
3. **شغّل المشروع:**
   ```
   npm run dev
   ```
   افتح اللينك اللي هيظهر لك (عادة `http://localhost:5173`).

للنسخة النهائية: `npm run build` — والمجلد الناتج `dist/`.

## فين أغيّر اللغة الافتراضية؟

في ملف واحد واضح: `src/i18n.js`

```js
export const DEFAULT_LANG = 'en'
```

غيّر `'en'` لـ `'ar'` لو عايز العربي هو الافتراضي. وملف `index.html` أصلاً مكتوب:
`<html lang="en" dir="ltr">`.

## بنية المشروع — بسيطة وواضحة

```
sealink-react/
├── package.json          # react, react-dom, react-router-dom, vite
├── vite.config.js
├── index.html            # lang="en" dir="ltr"
├── README.md
├── .gitignore
└── src/
    ├── main.jsx          # نقطة البداية
    ├── App.jsx           # كل الروابط (Routes)
    ├── index.css         # نظام التصميم كله
    ├── i18n.js           # اللغة — DEFAULT_LANG = 'en'
    ├── store.jsx         # اللغة + الدور + الشحنات + العقود (React Context)
    ├── data/
    │   ├── offices.js    # مكاتب مصرية — بيانات توضيحية
    │   └── shipments.js  # شحنات وعروض أسعار — بيانات توضيحية
    ├── components/
    │   ├── Header.jsx    # هيدر + زرار اللغة + اختيار الدور
    │   └── Footer.jsx
    └── pages/
        ├── Home.jsx  Offices.jsx  Tracking.jsx  NewShipment.jsx
        ├── Documents.jsx  Quotes.jsx  Payments.jsx
        ├── DashboardClient.jsx  DashboardBroker.jsx
        ├── DashboardAgency.jsx  DashboardPort.jsx
        ├── Login.jsx  Signup.jsx  ForgotPassword.jsx
        └── Ports.jsx  About.jsx  Contact.jsx
```

## جرّب إيه أول ما يشتغل؟

1. من الرئيسية: اضغط **New Shipment**، املأ الفورم، هيطلع لك رقم تتبع جديد.
2. اكتب رقم التتبع `SL-2041` في صفحة **Track Shipment** — هتشوف 7 مراحل.
3. من الهيدر غيّر الدور لـ **Broker**، افتح **Dashboard**، واضغط Accept على طلب — حالته هتتغير فوراً.
4. من **Quotes** اقبل عرض سعر، هيوديك على **Payments**، ادفع — هتظهر شاشة نجاح.
5. جرّب زرار اللغة في الهيدر: إنجليزي ↔ عربي، والصفحة كلها بتتقلب RTL.

## إصلاحات 2026-12-02

راجع `../test-checklist.md` — قسم «ما اتصلّح»: زرار Track بعد شحنة جديدة بيفتح رقم شحنتك نفسها، قبول المخلّص بيقدّم الشحنة للمرحلة 2، الدفع ببطاقة فاضية مرفوض، وفي زرار «Pay for Another Quote» بعد النجاح، والتسجيل بيرفض كلمتي مرور مختلفتين، واختيار اللغة بيتحفظ بعد التحديث. البناء اتأكد منه بعد الإصلاحات (`npm run build` — 57 module، بلا أخطاء).

## ملاحظة

بيانات المكاتب والشحنات والتواصل في المشروع **توضيحية للتصميم** — استبدلها بالبيانات الحقيقية قبل الإطلاق.
