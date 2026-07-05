# نموذج تسجيل الآيديثون — Ideathon Registration Form

نموذج تسجيل الفرق للمشاركة في فعالية الآيديثون، مبني بـ React + Vite + TypeScript، وجاهز للنشر على Vercel.

---

## نشر المشروع على Vercel

### الطريقة الأولى: من GitHub (الأسهل)

1. ارفع هذا المجلد على **GitHub** كـ repository جديد
2. اذهب إلى [vercel.com](https://vercel.com) وسجّل الدخول
3. اضغط **"Add New → Project"** وربط الـ repository
4. Vercel سيكتشف Vite تلقائياً — اضغط **Deploy**
5. بعد النشر، اذهب إلى **Settings → Environment Variables** وأضف:
   - `SMTP_USER` — بريدك على Gmail المرسل منه (مثال: `yourname@gmail.com`)
   - `SMTP_PASS` — كلمة مرور التطبيق من Google

### الطريقة الثانية: مباشرة بـ Vercel CLI

```bash
npm i -g vercel
vercel deploy
```

---

## إعداد البريد الإلكتروني (Gmail)

لكي تصل رسائل التسجيل إلى `tomouhpodcast@gmail.com`:

1. اذهب إلى حسابك على Google → **الأمان**
2. فعّل **التحقق بخطوتين**
3. ابحث عن **App passwords** وأنشئ كلمة مرور جديدة للتطبيق
4. استخدم هذه الكلمة كقيمة `SMTP_PASS`

---

## تشغيل المشروع محلياً

```bash
npm install
npm run dev
```

أنشئ ملف `.env` بنسخ `.env.example`:

```bash
cp .env.example .env
# ثم عدّل القيم فيه
```

---

## هيكل المشروع

```
ideathon-form/
├── api/
│   └── submit.js        # Vercel serverless function للبريد الإلكتروني
├── public/
│   ├── logo.png
│   └── logo.svg
├── src/
│   ├── pages/Home.tsx   # النموذج الرئيسي
│   ├── lib/utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.ts
├── vercel.json          # إعدادات Vercel
└── .env.example
```
