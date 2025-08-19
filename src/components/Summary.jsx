import React, { useMemo, useState } from "react";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { useFinance } from "../context/FinanceContext";
import { normalizeDateStr, daysInJalaliMonth } from "../utils/numberUtils";

const Summary = ({ filter = {} }) => {
  const { incomes, expenses } = useFinance();
  const [mode, setMode] = useState("daily"); // daily / monthly
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date().toLocaleDateString("fa-IR").replace(/\//g, "/");
    return normalizeDateStr(today);
  });

  // filtered arrays (respect filter prop) -- use normalizeDateStr for comparisons
  const filtered = useMemo(() => {
    const sStart = normalizeDateStr(filter.startDate || "");
    const sEnd = normalizeDateStr(filter.endDate || "");
    const q = (filter.q || "").toLowerCase();
    const typeFilter = (filter.type || "").toLowerCase();

    const applyFilter = (arr) =>
      arr.filter((r) => {
        const d = normalizeDateStr(r.date || "");
        if (sStart && d < sStart) return false;
        if (sEnd && d > sEnd) return false;
        if (typeFilter && (r.type || "").toLowerCase() !== typeFilter)
          return false;
        if (q) {
          const hay = (
            (r.type || "") +
            " " +
            (r.note || "") +
            " " +
            (r._label || "")
          ).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

    return {
      incomes: applyFilter(incomes),
      expenses: applyFilter(expenses),
    };
  }, [incomes, expenses, filter]);

  // compute totals/details depending on mode & selectedDate
  const totals = useMemo(() => {
    if (!selectedDate) return { totalIncome: 0, totalExpense: 0, details: [] };
    const norm = normalizeDateStr(selectedDate);
    const [yStr, mStr] = norm.split("/").map(String);
    const y = Number(yStr || 0);
    const m = Number(mStr || 0);

    if (mode === "daily") {
      const daysCount = daysInJalaliMonth(y, m);
      const days = Array.from({ length: daysCount }, (_, i) => i + 1);
      const details = days.map((day) => {
        const dayStr = `${String(y).padStart(4, "0")}/${String(m).padStart(
          2,
          "0"
        )}/${String(day).padStart(2, "0")}`;
        const income = filtered.incomes
          .filter((i) => normalizeDateStr(i.date) === dayStr)
          .reduce(
            (s, it) => s + (Number(it.pos || 0) + Number(it.cash || 0)),
            0
          );
        const expense = filtered.expenses
          .filter((e) => normalizeDateStr(e.date) === dayStr)
          .reduce((s, it) => s + Number(it.amount || 0), 0);
        return { label: `روز ${day}`, income, expense };
      });
      return {
        totalIncome: details.reduce((s, d) => s + d.income, 0),
        totalExpense: details.reduce((s, d) => s + d.expense, 0),
        details,
      };
    } else {
      // monthly
      const months = Array.from({ length: 12 }, (_, i) => i + 1);
      const details = months.map((mon) => {
        const prefix = `${String(y).padStart(4, "0")}/${String(mon).padStart(
          2,
          "0"
        )}`;
        const income = filtered.incomes
          .filter((i) => (normalizeDateStr(i.date) || "").startsWith(prefix))
          .reduce(
            (s, it) => s + (Number(it.pos || 0) + Number(it.cash || 0)),
            0
          );
        const expense = filtered.expenses
          .filter((e) => (normalizeDateStr(e.date) || "").startsWith(prefix))
          .reduce((s, it) => s + Number(it.amount || 0), 0);
        return { label: `ماه ${mon}`, income, expense };
      });
      return {
        totalIncome: details.reduce((s, d) => s + d.income, 0),
        totalExpense: details.reduce((s, d) => s + d.expense, 0),
        details,
      };
    }
  }, [mode, selectedDate, filtered]);

  return (
    <div className="bg-gray-800 p-4 rounded space-y-3">
      <div className="flex items-center gap-3">
        <div>
          <label className="block text-sm text-gray-300">
            انتخاب تاریخ مرجع
          </label>
          <DatePicker
            value={selectedDate}
            onChange={(d) =>
              d ? setSelectedDate(d.format("YYYY/MM/DD")) : setSelectedDate("")
            }
            calendar={persian}
            locale={persian_fa}
            inputClass="bg-gray-900 text-white p-2 rounded text-sm w-40"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-300">حالت</label>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="bg-gray-900 text-white p-2 rounded text-sm">
            <option value="daily">روزهای ماه</option>
            <option value="monthly">ماه‌های سال</option>
          </select>
        </div>

        <div className="ml-auto text-right">
          <div className="text-sm text-green-300">کل درآمد</div>
          <div className="text-2xl font-bold text-white">
            {totals.totalIncome.toLocaleString("fa-IR")}
          </div>
        </div>

        <div className="text-right">
          <div className="text-sm text-red-300">کل هزینه</div>
          <div className="text-2xl font-bold text-white">
            {totals.totalExpense.toLocaleString("fa-IR")}
          </div>
        </div>
      </div>

      {/* خلاصه ردیف‌ها — حالا کل جزئیات (روزها یا ماه‌ها) نمایش داده می‌شوند */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {totals.details.map((d) => (
          <div
            key={d.label}
            className="bg-gray-900 p-2 rounded flex justify-between">
            <div className="text-sm text-gray-300">{d.label}</div>
            <div className="text-sm text-right">
              <div className="text-green-300">
                {d.income.toLocaleString("fa-IR")}
              </div>
              <div className="text-red-300">
                {d.expense.toLocaleString("fa-IR")}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Summary;
