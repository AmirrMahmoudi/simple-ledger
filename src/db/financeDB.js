// import Dexie from "dexie";
// export const db = new Dexie("FinanceDB");
// db.version(1).stores({
//   incomes: "++id, date, pos, cash",
//   expenses: "++id, date, amount, type",
// });


// src/db/financeDB.js
import Dexie from "dexie";

export const db = new Dexie("FinanceDB");

// v1 => incomes/expenses
// v2 => اضافه شدن فیلدهای note و category + جدول categories
db.version(1).stores({
  incomes: "++id, date, pos, cash",
  expenses: "++id, date, amount, type",
});

db.version(2).stores({
  incomes: "++id, date, pos, cash, note",
  expenses: "++id, date, amount, type, category, note",
  categories: "++id, name",
}).upgrade(async (tx) => {
  // اگر قبلاً داده هست و فیلدها وجود ندارن، مقدار خالی بذار
  const incomes = await tx.table("incomes").toArray();
  for (const i of incomes) {
    if (i.note === undefined) i.note = "";
    await tx.table("incomes").put(i);
  }
  const expenses = await tx.table("expenses").toArray();
  for (const e of expenses) {
    if (e.category === undefined) e.category = "";
    if (e.note === undefined) e.note = "";
    await tx.table("expenses").put(e);
  }
});

// مقداردهی اولیه‌ی دسته‌بندی‌ها (فقط اگر خالی بود)
export const seedCategoriesIfEmpty = async () => {
  const count = await db.categories.count();
  if (count > 0) return;

  const defaults = [
    "اجاره", "حقوق", "خرید کالا/انبار", "بسته‌بندی", "آرایشی مصرفی مغازه",
    "قبوض (آب/برق/گاز/اینترنت)", "مالیات/بیمه", "تبلیغات/اینستاگرام",
    "نقل‌و‌انتقال/حمل", "تعمیرات/نگهداری", "لوازم اداری", "سایر"
  ];
  await db.categories.bulkAdd(defaults.map(name => ({ name })));
};
