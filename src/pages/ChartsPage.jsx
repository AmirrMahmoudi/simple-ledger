// import React, { useMemo, useState } from "react";
// import { useFinance } from "../context/FinanceContext";
// import { normalizeDateStr, daysInJalaliMonth } from "../utils/numberUtils";
// import DatePicker from "react-multi-date-picker";
// import persian from "react-date-object/calendars/persian";
// import persian_fa from "react-date-object/locales/persian_fa";
// import {
//   ResponsiveContainer,
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   BarChart,
//   Bar,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";
// import DateObject from "react-date-object";

// const ChartsPage = () => {
//   const { incomes, expenses } = useFinance();
//   const [refDate, setRefDate] = useState(() =>
//     normalizeDateStr(new DateObject({ calendar: persian }).format("YYYY/MM/DD"))
//   );

//   const [yStr, mStr] = normalizeDateStr(refDate || "1403/01/01").split("/");
//   const y = Number(yStr) || 0;
//   const m = Number(mStr) || 1;
//   // داده‌های ماه جاری: روند روزانه
//   const dailyData = useMemo(() => {
//     const daysCount = daysInJalaliMonth(y, m);
//     const days = Array.from({ length: daysCount }, (_, i) => i + 1);
//     return days.map((d) => {
//       const dayStr = `${String(y).padStart(4, "0")}/${String(m).padStart(
//         2,
//         "0"
//       )}/${String(d).padStart(2, "0")}`;
//       const inc = incomes
//         .filter((i) => normalizeDateStr(i.date) === dayStr)
//         .reduce((s, it) => s + (Number(it.pos || 0) + Number(it.cash || 0)), 0);
//       const exp = expenses
//         .filter((e) => normalizeDateStr(e.date) === dayStr)
//         .reduce((s, it) => s + Number(it.amount || 0), 0);
//       return { day: `روز ${d}`, income: inc, expense: exp };
//     });
//   }, [incomes, expenses, y, m]);

//   // داده‌های 12ماه سال: بارچارت
//   const monthlyData = useMemo(() => {
//     const months = Array.from({ length: 12 }, (_, i) => i + 1);
//     return months.map((mon) => {
//       const prefix = `${String(y).padStart(4, "0")}/${String(mon).padStart(
//         2,
//         "0"
//       )}`;
//       const inc = incomes
//         .filter((i) => (normalizeDateStr(i.date) || "").startsWith(prefix))
//         .reduce((s, it) => s + (Number(it.pos || 0) + Number(it.cash || 0)), 0);
//       const exp = expenses
//         .filter((e) => (normalizeDateStr(e.date) || "").startsWith(prefix))
//         .reduce((s, it) => s + Number(it.amount || 0), 0);
//       return { month: `ماه ${mon}`, income: inc, expense: exp };
//     });
//   }, [incomes, expenses, y]);

//   // سهم دسته‌بندی‌ها (سال/ماه انتخابی)
//   const categoryPie = useMemo(() => {
//     const prefix = `${String(y).padStart(4, "0")}/${String(m).padStart(
//       2,
//       "0"
//     )}`;
//     const map = new Map();
//     expenses.forEach((e) => {
//       const d = normalizeDateStr(e.date || "");
//       if (!d.startsWith(prefix)) return;
//       const cat = e.category || "بدون دسته";
//       const val = Number(e.amount || 0);
//       map.set(cat, (map.get(cat) || 0) + val);
//     });
//     const arr = Array.from(map.entries()).map(([name, value]) => ({
//       name,
//       value,
//     }));
//     arr.sort((a, b) => b.value - a.value);
//     return arr;
//   }, [expenses, y, m]);

//   return (
//     <div className="p-6 space-y-6 text-gray-200">
//       <div className="flex items-center gap-3">
//         <div>
//           <label className="block text-sm text-gray-300">
//             انتخاب تاریخ مرجع
//           </label>
//           <DatePicker
//             value={refDate}
//             onChange={(d) =>
//               setRefDate(d ? normalizeDateStr(d.format("YYYY/MM/DD")) : "")
//             }
//             calendar={persian}
//             locale={persian_fa}
//             inputClass="bg-gray-900 text-white p-2 rounded text-sm w-40"
//           />
//         </div>
//         <div className="text-sm text-gray-400">
//           سال: {y} — ماه: {m}
//         </div>
//       </div>

//       <div className="bg-gray-900 p-4 rounded space-y-3">
//         <h3 className="font-bold">روند روزانه‌ی ماه جاری</h3>
//         <div className="w-full h-72">
//           <ResponsiveContainer>
//             <LineChart data={dailyData}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="day" interval={0} tick={{ fontSize: 10 }} />
//               <YAxis />
//               <Tooltip
//                 formatter={(v) => new Intl.NumberFormat("fa-IR").format(v)}
//               />
//               <Legend />
//               <Line type="monotone" dataKey="income" name="درآمد" />
//               <Line type="monotone" dataKey="expense" name="هزینه" />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       <div className="bg-gray-900 p-4 rounded space-y-3">
//         <h3 className="font-bold">جمع ماهانه‌ی سال</h3>
//         <div className="w-full h-72">
//           <ResponsiveContainer>
//             <BarChart data={monthlyData}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="month" />
//               <YAxis />
//               <Tooltip
//                 formatter={(v) => new Intl.NumberFormat("fa-IR").format(v)}
//               />
//               <Legend />
//               <Bar dataKey="income" name="درآمد" />
//               <Bar dataKey="expense" name="هزینه" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       <div className="bg-gray-900 p-4 rounded space-y-3">
//         <h3 className="font-bold">سهم دسته‌بندی‌ها (ماه انتخابی)</h3>
//         <div className="w-full h-72">
//           <ResponsiveContainer>
//             <PieChart>
//               <Pie
//                 data={categoryPie}
//                 dataKey="value"
//                 nameKey="name"
//                 label={(p) =>
//                   `${p.name} (${new Intl.NumberFormat("fa-IR").format(
//                     p.value
//                   )})`
//                 }
//                 outerRadius="80%">
//                 {categoryPie.map((entry, idx) => (
//                   <Cell key={`cell-${idx}`} />
//                 ))}
//               </Pie>
//               <Tooltip
//                 formatter={(v) => new Intl.NumberFormat("fa-IR").format(v)}
//               />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChartsPage;



// ! test

import React, { useMemo, useState } from "react";
import { useFinance } from "../context/FinanceContext";
import { normalizeDateStr, daysInJalaliMonth } from "../utils/numberUtils";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import DateObject from "react-date-object";

// رنگ‌های سفارشی برای نمودارها
const COLORS = ['#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#8B5CF6'];

const ChartsPage = () => {
  const { incomes, expenses } = useFinance();
  const [refDate, setRefDate] = useState(() =>
    normalizeDateStr(new DateObject({ calendar: persian }).format("YYYY/MM/DD"))
  );

  const [yStr, mStr] = normalizeDateStr(refDate || "1403/01/01").split("/");
  const y = Number(yStr) || 0;
  const m = Number(mStr) || 1;

  // داده‌های ماه جاری: روند روزانه
  const dailyData = useMemo(() => {
    const daysCount = daysInJalaliMonth(y, m);
    const days = Array.from({ length: daysCount }, (_, i) => i + 1);
    return days.map((d) => {
      const dayStr = `${String(y).padStart(4, "0")}/${String(m).padStart(
        2,
        "0"
      )}/${String(d).padStart(2, "0")}`;
      const inc = incomes
        .filter((i) => normalizeDateStr(i.date) === dayStr)
        .reduce((s, it) => s + (Number(it.pos || 0) + Number(it.cash || 0)), 0);
      const exp = expenses
        .filter((e) => normalizeDateStr(e.date) === dayStr)
        .reduce((s, it) => s + Number(it.amount || 0), 0);
      return { day: `روز ${d}`, income: inc, expense: exp };
    });
  }, [incomes, expenses, y, m]);

  // داده‌های 12ماه سال: بارچارت
  const monthlyData = useMemo(() => {
    const months = Array.from({ length: 12 }, (_, i) => i + 1);
    return months.map((mon) => {
      const prefix = `${String(y).padStart(4, "0")}/${String(mon).padStart(
        2,
        "0"
      )}`;
      const inc = incomes
        .filter((i) => (normalizeDateStr(i.date) || "").startsWith(prefix))
        .reduce((s, it) => s + (Number(it.pos || 0) + Number(it.cash || 0)), 0);
      const exp = expenses
        .filter((e) => (normalizeDateStr(e.date) || "").startsWith(prefix))
        .reduce((s, it) => s + Number(it.amount || 0), 0);
      return { month: `ماه ${mon}`, income: inc, expense: exp };
    });
  }, [incomes, expenses, y]);

  // سهم دسته‌بندی‌ها (سال/ماه انتخابی)
  const categoryPie = useMemo(() => {
    const prefix = `${String(y).padStart(4, "0")}/${String(m).padStart(
      2,
      "0"
    )}`;
    const map = new Map();
    expenses.forEach((e) => {
      const d = normalizeDateStr(e.date || "");
      if (!d.startsWith(prefix)) return;
      const cat = e.category || "بدون دسته";
      const val = Number(e.amount || 0);
      map.set(cat, (map.get(cat) || 0) + val);
    });
    const arr = Array.from(map.entries()).map(([name, value]) => ({
      name,
      value,
    }));
    arr.sort((a, b) => b.value - a.value);
    return arr;
  }, [expenses, y, m]);

  return (
    <div className="p-6 space-y-8 bg-gray-800 min-h-screen text-gray-100 font-sans">
      <div className="flex items-center gap-4 bg-gray-900 p-4 rounded-lg shadow-lg">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            انتخاب تاریخ مرجع
          </label>
          <DatePicker
            value={refDate}
            onChange={(d) =>
              setRefDate(d ? normalizeDateStr(d.format("YYYY/MM/DD")) : "")
            }
            calendar={persian}
            locale={persian_fa}
            inputClass="bg-gray-700 text-white p-2 rounded-lg text-sm w-48 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div className="text-sm text-gray-300 font-medium">
          سال: {y} — ماه: {m}
        </div>
      </div>

      <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
        <h3 className="font-bold text-lg text-emerald-400 mb-4">روند روزانه‌ی ماه جاری</h3>
        <div className="w-full h-80">
          <ResponsiveContainer>
            <LineChart data={dailyData} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
              <CartesianGrid stroke="#374151" strokeDasharray="3 3" />
              <XAxis
                dataKey="day"
                interval={0}
                tick={{ fill: '#D1D5DB', fontSize: 12 }}
                tickLine={{ stroke: '#D1D5DB' }}
              />
              <YAxis
                tick={{ fill: '#D1D5DB', fontSize: 12 }}
                tickFormatter={(v) => new Intl.NumberFormat("fa-IR").format(v)}
              />
              <Tooltip
                contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }}
                formatter={(v) => new Intl.NumberFormat("fa-IR").format(v)}
              />
              <Legend wrapperStyle={{ paddingTop: '10px', color: '#D1D5DB' }} />
              <Line
                type="monotone"
                dataKey="income"
                name="درآمد"
                stroke="#10B981"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="expense"
                name="هزینه"
                stroke="#EF4444"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
        <h3 className="font-bold text-lg text-emerald-400 mb-4">جمع ماهانه‌ی سال</h3>
        <div className="w-full h-80">
          <ResponsiveContainer>
            <BarChart data={monthlyData} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
              <CartesianGrid stroke="#374151" strokeDasharray="3 3" />
              <XAxis
                dataKey="month"
                tick={{ fill: '#D1D5DB', fontSize: 12 }}
                tickLine={{ stroke: '#D1D5DB' }}
              />
              <YAxis
                tick={{ fill: '#D1D5DB', fontSize: 12 }}
                tickFormatter={(v) => new Intl.NumberFormat("fa-IR").format(v)}
              />
              <Tooltip
                contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }}
                formatter={(v) => new Intl.NumberFormat("fa-IR").format(v)}
              />
              <Legend wrapperStyle={{ paddingTop: '10px', color: '#D1D5DB' }} />
              <Bar dataKey="income" name="درآمد" fill="#10B981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" name="هزینه" fill="#EF4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
        <h3 className="font-bold text-lg text-emerald-400 mb-4">سهم دسته‌بندی‌ها (ماه انتخابی)</h3>
        <div className="w-full h-80">
          <ResponsiveContainer>
            <PieChart margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
              <Pie
                data={categoryPie}
                dataKey="value"
                nameKey="name"
                label={(p) =>
                  `${p.name} (${new Intl.NumberFormat("fa-IR").format(p.value)})`
                }
                outerRadius="80%"
                animationDuration={800}
              >
                {categoryPie.map((entry, idx) => (
                  <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }}
                formatter={(v) => new Intl.NumberFormat("fa-IR").format(v)}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ChartsPage;