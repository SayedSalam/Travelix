# Travelix

موقع سفر مبني بـ React + Vite، جاهز للنشر على GitHub Pages أوتوماتيك.

## النشر (مرة واحدة)

```bash
git init
git add .
git commit -m "Travelix website"
git branch -M main
git remote add origin https://github.com/USERNAME/travelix.git
git push -u origin main
```

بعدها من إعدادات الريبو على GitHub:
**Settings → Pages → Source → GitHub Actions**

كل push على main هيبني الموقع وينشره تلقائيًا.

## التشغيل محليًا

```bash
npm install
npm run dev
```
