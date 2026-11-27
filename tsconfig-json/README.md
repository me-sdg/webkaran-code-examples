# نمونهٔ عملی tsconfig.json

در این نمونه، TypeScript فایل‌های پوشهٔ `src` را بررسی می‌کند و خروجی جاوااسکریپت را در `dist` می‌سازد. برای اجرا به Node.js و npm نیاز دارید.

```sh
npm install
npm run check
npm start
```

`npm run check` فقط تایپ‌ها را بررسی می‌کند. `npm start` ابتدا پروژه را می‌سازد و سپس پیام «Hello, TypeScript!» را چاپ می‌کند.

برای دیدن اثر `noUncheckedIndexedAccess`، عبارت `names[0] ?? "reader"` را در `src/index.ts` به `names[0]` تغییر دهید و دوباره `npm run check` را اجرا کنید. یک آرایه ممکن است خالی باشد، پس TypeScript مقدار احتمالی `undefined` را گزارش می‌کند.

[مقالهٔ «تنظیمات مهم tsconfig.json به زبان ساده» در بلاگ وب‌کاران](https://webkaran.com/blog/typescript-tsconfig-json-guide/)
