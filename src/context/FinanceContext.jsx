// import React, { createContext, useContext, useState, useEffect } from "react";
// import { db } from "../db/financeDB";
// import { normalizeDateStr } from "../utils/numberUtils";

// const FinanceContext = createContext();
// export const useFinance = () => useContext(FinanceContext);

// export const FinanceProvider = ({ children }) => {
//   const [incomes, setIncomes] = useState([]);
//   const [expenses, setExpenses] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const loadData = async () => {
//     setLoading(true);
//     try {
//       const allIncomes = (await db.incomes.toArray()).map((i) => ({
//         ...i,
//         date: normalizeDateStr(i.date),
//       }));
//       const allExpenses = (await db.expenses.toArray()).map((e) => ({
//         ...e,
//         date: normalizeDateStr(e.date),
//       }));
//       // sort desc by date (string YYYY/MM/DD sorts lexicographically)
//       allIncomes.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
//       allExpenses.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
//       setIncomes(allIncomes);
//       setExpenses(allExpenses);
//     } catch (err) {
//       console.error("loadData error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadData();
//   }, []);

//   // add
//   const addIncome = async (income) => {
//     const rec = {
//       ...income,
//       date: normalizeDateStr(income.date),
//     };
//     await db.incomes.add(rec);
//     await loadData();
//   };

//   const addExpense = async (expense) => {
//     const rec = {
//       ...expense,
//       date: normalizeDateStr(expense.date),
//     };
//     await db.expenses.add(rec);
//     await loadData();
//   };

//   // update
//   const updateIncome = async (id, updates) => {
//     if (updates.date) updates.date = normalizeDateStr(updates.date);
//     await db.incomes.update(id, updates);
//     await loadData();
//   };

//   const updateExpense = async (id, updates) => {
//     if (updates.date) updates.date = normalizeDateStr(updates.date);
//     await db.expenses.update(id, updates);
//     await loadData();
//   };

//   // delete
//   const deleteIncome = async (id) => {
//     await db.incomes.delete(id);
//     await loadData();
//   };

//   const deleteExpense = async (id) => {
//     await db.expenses.delete(id);
//     await loadData();
//   };

//   // export / import (backup)
//   const exportData = async () => {
//     const allIncomes = await db.incomes.toArray();
//     const allExpenses = await db.expenses.toArray();
//     return JSON.stringify({ incomes: allIncomes, expenses: allExpenses });
//   };

//   /**
//    * importJson: string or object
//    * options: { replace: boolean } - if replace=true, clears DB and writes new
//    */
//   const importData = async (importJson, options = { replace: false }) => {
//     let data = importJson;
//     if (typeof importJson === "string") {
//       data = JSON.parse(importJson);
//     }
//     const { incomes: importedIncomes = [], expenses: importedExpenses = [] } = data;
//     if (options.replace) {
//       await db.transaction("rw", db.incomes, db.expenses, async () => {
//         await db.incomes.clear();
//         await db.expenses.clear();
//         if (importedIncomes.length) {
//           const normalized = importedIncomes.map((i) => ({ ...i, date: normalizeDateStr(i.date) }));
//           await db.incomes.bulkAdd(normalized);
//         }
//         if (importedExpenses.length) {
//           const normalized = importedExpenses.map((e) => ({ ...e, date: normalizeDateStr(e.date) }));
//           await db.expenses.bulkAdd(normalized);
//         }
//       });
//     } else {
//       // merge (ignore ids duplications - Dexie will auto assign new ids if no id)
//       if (importedIncomes.length) {
//         const normalized = importedIncomes.map((i) => ({ ...i, date: normalizeDateStr(i.date) }));
//         await db.incomes.bulkAdd(normalized);
//       }
//       if (importedExpenses.length) {
//         const normalized = importedExpenses.map((e) => ({ ...e, date: normalizeDateStr(e.date) }));
//         await db.expenses.bulkAdd(normalized);
//       }
//     }
//     await loadData();
//   };

//   return (
//     <FinanceContext.Provider
//       value={{
//         incomes,
//         expenses,
//         loading,
//         addIncome,
//         addExpense,
//         updateIncome,
//         updateExpense,
//         deleteIncome,
//         deleteExpense,
//         exportData,
//         importData,
//         reload: loadData,
//       }}
//     >
//       {children}
//     </FinanceContext.Provider>
//   );
// };

import React, { createContext, useContext, useState, useEffect } from "react";
import { db, seedCategoriesIfEmpty } from "../db/financeDB";
import { normalizeDateStr } from "../utils/numberUtils";

const FinanceContext = createContext();
export const useFinance = () => useContext(FinanceContext);

export const FinanceProvider = ({ children }) => {
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      await seedCategoriesIfEmpty();

      const [allIncomes, allExpenses, cats] = await Promise.all([
        db.incomes.toArray(),
        db.expenses.toArray(),
        db.categories.orderBy("name").toArray(),
      ]);

      const normIncomes = allIncomes
        .map((i) => ({
          ...i,
          date: normalizeDateStr(i.date),
          note: i.note || "",
        }))
        .sort((a, b) => (b.date || "").localeCompare(a.date || ""));

      const normExpenses = allExpenses
        .map((e) => ({
          ...e,
          date: normalizeDateStr(e.date),
          category: e.category || "",
          note: e.note || "",
        }))
        .sort((a, b) => (b.date || "").localeCompare(a.date || ""));

      setIncomes(normIncomes);
      setExpenses(normExpenses);
      setCategories(cats);
    } catch (err) {
      console.error("loadData error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // دسته‌بندی‌ها
  const addCategory = async (name) => {
    const trimmed = String(name || "").trim();
    if (!trimmed) return null;
    const exists = await db.categories
      .where("name")
      .equalsIgnoreCase(trimmed)
      .first();
    if (exists) return exists;
    const id = await db.categories.add({ name: trimmed });
    await loadData();
    return { id, name: trimmed };
  };

  // add
  const addIncome = async (income) => {
    const rec = {
      ...income,
      date: normalizeDateStr(income.date),
      note: income.note || "",
    };
    await db.incomes.add(rec);
    await loadData();
  };

  const addExpense = async (expense) => {
    const rec = {
      ...expense,
      date: normalizeDateStr(expense.date),
      category: expense.category || "",
      note: expense.note || "",
    };
    await db.expenses.add(rec);
    if (rec.category) await addCategory(rec.category);
    await loadData();
  };

  // update
  const updateIncome = async (id, updates) => {
    if (updates.date) updates.date = normalizeDateStr(updates.date);
    if (updates.note === undefined) updates.note = "";
    await db.incomes.update(id, updates);
    await loadData();
  };

  const updateExpense = async (id, updates) => {
    if (updates.date) updates.date = normalizeDateStr(updates.date);
    if (updates.category) await addCategory(updates.category);
    if (updates.note === undefined) updates.note = "";
    await db.expenses.update(id, updates);
    await loadData();
  };

  // delete
  const deleteIncome = async (id) => {
    await db.incomes.delete(id);
    await loadData();
  };

  const deleteExpense = async (id) => {
    await db.expenses.delete(id);
    await loadData();
  };

  // export / import
  const exportData = async () => {
    const [allIncomes, allExpenses, allCategories] = await Promise.all([
      db.incomes.toArray(),
      db.expenses.toArray(),
      db.categories.toArray(),
    ]);
    return JSON.stringify({
      incomes: allIncomes,
      expenses: allExpenses,
      categories: allCategories,
    });
  };

  const importData = async (importJson, options = { replace: false }) => {
    let data = importJson;
    if (typeof importJson === "string") data = JSON.parse(importJson);
    const { incomes: ii = [], expenses: ee = [], categories: cc = [] } = data;

    if (options.replace) {
      await db.transaction(
        "rw",
        db.incomes,
        db.expenses,
        db.categories,
        async () => {
          await db.incomes.clear();
          await db.expenses.clear();
          await db.categories.clear();

          if (cc.length)
            await db.categories.bulkAdd(cc.map((c) => ({ name: c.name })));
          if (ii.length) {
            const normalized = ii.map((i) => ({
              ...i,
              date: normalizeDateStr(i.date),
            }));
            await db.incomes.bulkAdd(normalized);
          }
          if (ee.length) {
            const normalized = ee.map((e) => ({
              ...e,
              date: normalizeDateStr(e.date),
            }));
            await db.expenses.bulkAdd(normalized);
          }
        }
      );
    } else {
      if (cc.length)
        await db.categories.bulkAdd(
          cc.map((c) => ({ name: c.name })).filter(Boolean)
        );
      if (ii.length) {
        const normalized = ii.map((i) => ({
          ...i,
          date: normalizeDateStr(i.date),
        }));
        await db.incomes.bulkAdd(normalized);
      }
      if (ee.length) {
        const normalized = ee.map((e) => ({
          ...e,
          date: normalizeDateStr(e.date),
        }));
        await db.expenses.bulkAdd(normalized);
      }
    }
    await loadData();
  };

  return (
    <FinanceContext.Provider
      value={{
        incomes,
        expenses,
        categories,
        loading,
        addIncome,
        addExpense,
        updateIncome,
        updateExpense,
        deleteIncome,
        deleteExpense,
        addCategory,
        exportData,
        importData,
        reload: loadData,
      }}>
      {children}
    </FinanceContext.Provider>
  );
};
