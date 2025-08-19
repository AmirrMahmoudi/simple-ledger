// // src/utils/numberUtils.js
// export const persianToEnglishMap = {
//   "۰": "0",
//   "۱": "1",
//   "۲": "2",
//   "۳": "3",
//   "۴": "4",
//   "۵": "5",
//   "۶": "6",
//   "۷": "7",
//   "۸": "8",
//   "۹": "9",
//   "٠": "0",
//   "١": "1",
//   "٢": "2",
//   "٣": "3",
//   "٤": "4",
//   "٥": "5",
//   "٦": "6",
//   "٧": "7",
//   "٨": "8",
//   "٩": "9",
// };

// export const toEnglishDigits = (s = "") => {
//   return String(s).replace(/[۰-۹٠-٩]/g, (ch) => persianToEnglishMap[ch] ?? ch);
// };

// // format for display (fa-IR) — includes thousands separators and Persian digits
// export const formatForDisplay = (englishDigitsStr) => {
//   if (englishDigitsStr == null || englishDigitsStr === "") return "";
//   const n = Number(
//     toEnglishDigits(String(englishDigitsStr)).replace(/\D/g, "")
//   );
//   if (!isFinite(n)) return "";
//   return new Intl.NumberFormat("fa-IR").format(n);
// };

// // normalize date strings to YYYY/MM/DD (keeps as string)
// export const normalizeDateStr = (dateStr = "") => {
//   if (!dateStr) return "";
//   let s = String(dateStr).trim();
//   s = toEnglishDigits(s);
//   s = s.replace(/[-\\\s.]/g, "/");
//   const parts = s.split("/").filter(Boolean);
//   if (parts.length === 3) {
//     const y = parts[0].padStart(4, "0");
//     const m = parts[1].padStart(2, "0");
//     const d = parts[2].padStart(2, "0");
//     return `${y}/${m}/${d}`;
//   }
//   return s;
// };

// // اضافه کن در src/utils/numberUtils.js

// // بررسی کبیسه‌ی ساده بر پایه‌ی باقیمانده 33-ساله (قاعده‌ی معمول برای کاربردهای محلی)
// export const isJalaliLeap = (jy) => {
//   const mod = Number(jy) % 33;
//   // سال‌هایی که باقیمانده‌شان یکی از این اعداد است، معمولاً کبیسه‌اند
//   const leapSet = [1, 5, 9, 13, 17, 22, 26, 30];
//   return leapSet.includes(mod);
// };

// export const daysInJalaliMonth = (jy, jm) => {
//   const year = Number(jy) || 0;
//   const month = Number(jm) || 1;
//   if (month >= 1 && month <= 6) return 31;
//   if (month >= 7 && month <= 11) return 30;
//   // month === 12
//   return isJalaliLeap(year) ? 30 : 29;
// };

// src/utils/numberUtils.js

export const persianToEnglishMap = {
  "۰": "0",
  "۱": "1",
  "۲": "2",
  "۳": "3",
  "۴": "4",
  "۵": "5",
  "۶": "6",
  "۷": "7",
  "۸": "8",
  "۹": "9",
  "٠": "0",
  "١": "1",
  "٢": "2",
  "٣": "3",
  "٤": "4",
  "٥": "5",
  "٦": "6",
  "٧": "7",
  "٨": "8",
  "٩": "9",
};

export const toEnglishDigits = (s = "") =>
  String(s).replace(/[۰-۹٠-٩]/g, (ch) => persianToEnglishMap[ch] ?? ch);

// نمایش فارسی با جداکننده هزارگان
export const formatForDisplay = (englishDigitsStr) => {
  if (englishDigitsStr == null || englishDigitsStr === "") return "";
  const n = Number(
    toEnglishDigits(String(englishDigitsStr)).replace(/\D/g, "")
  );
  if (!isFinite(n)) return "";
  return new Intl.NumberFormat("fa-IR").format(n);
};

// نرمال‌سازی تاریخ به YYYY/MM/DD
export const normalizeDateStr = (dateStr = "") => {
  if (!dateStr) return "";
  let s = String(dateStr).trim();
  s = toEnglishDigits(s);
  s = s.replace(/[-\s.\\]/g, "/");
  const parts = s.split("/").filter(Boolean);
  if (parts.length === 3) {
    const y = parts[0].padStart(4, "0");
    const m = parts[1].padStart(2, "0");
    const d = parts[2].padStart(2, "0");
    return `${y}/${m}/${d}`;
  }
  return s;
};

// کبیسه (قاعده 33 ساله)
export const isJalaliLeap = (jy) => {
  const mod = Number(jy) % 33;
  const leapSet = [1, 5, 9, 13, 17, 22, 26, 30];
  return leapSet.includes(mod);
};

export const daysInJalaliMonth = (jy, jm) => {
  const year = Number(jy) || 0;
  const month = Number(jm) || 1;
  if (month >= 1 && month <= 6) return 31;
  if (month >= 7 && month <= 11) return 30;
  return isJalaliLeap(year) ? 30 : 29;
};
