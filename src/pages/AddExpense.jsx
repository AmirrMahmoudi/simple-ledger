// import React, { useState } from "react";
// import DatePicker from "react-multi-date-picker";
// import persian from "react-date-object/calendars/persian";
// import persian_fa from "react-date-object/locales/persian_fa";
// import { useFinance } from "../context/FinanceContext";
// import {
//   toEnglishDigits,
//   formatForDisplay,
//   normalizeDateStr,
// } from "../utils/numberUtils";

// const AddExpense = () => {
//   const { addExpense } = useFinance();
//   const [date, setDate] = useState("");
//   const [amount, setAmount] = useState(""); // ذخیره به صورت انگلیسی
//   const [type, setType] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!date || !amount || !type) return;

//     await addExpense({
//       date: normalizeDateStr(date),
//       amount: Number(amount),
//       type,
//     });

//     setDate("");
//     setAmount("");
//     setType("");
//     alert("هزینه با موفقیت ثبت شد");
//   };

//   const handleAmountChange = (e) => {
//     const englishValue = toEnglishDigits(e.target.value).replace(/\D/g, "");
//     setAmount(englishValue);
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4 text-gray-200 relative">
//       {/* تاریخ */}
//       <div>
//         <label>تاریخ:</label>
//         <DatePicker
//           value={date}
//           onChange={(dateObj) => {
//             if (dateObj) setDate(dateObj.format("YYYY/MM/DD"));
//           }}
//           calendar={persian}
//           locale={persian_fa}
//           inputClass="bg-gray-800 text-white p-2 rounded w-full"
//         />
//       </div>

//       {/* مبلغ */}
//       <div className="relative">
//         <label>مبلغ هزینه:</label>
//         <input
//           type="text"
//           value={formatForDisplay(amount)}
//           onChange={handleAmountChange}
//           className="bg-gray-800 text-white p-2  ps-14 rounded w-full pr-12 "
//           style={{ direction: "rtl" }}
//         />
//         <span className="absolute left-3 top-9 text-gray-400 text-sm pointer-events-none">
//           تومان
//         </span>
//       </div>

//       {/* نوع هزینه */}
//       <div>
//         <label>نوع هزینه:</label>
//         <input
//           type="text"
//           value={type}
//           onChange={(e) => setType(e.target.value)}
//           className="bg-gray-800 text-white p-2 rounded w-full"
//         />
//       </div>

//       {/* دکمه */}
//       <button className="bg-purple-600 px-4 py-2 rounded">ثبت</button>
//     </form>
//   );
// };

// export default AddExpense;

import { useState } from "react";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { useFinance } from "../context/FinanceContext";
import { toEnglishDigits, formatForDisplay, normalizeDateStr } from "../utils/numberUtils";
import CategorySelect from "../components/CategorySelect";

const AddExpense = () => {
  const { addExpense } = useFinance();
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!date || !amount) return;

    await addExpense({
      date: normalizeDateStr(date),
      amount: Number(amount),
      type,
      category,
      note,
    });

    setDate(""); setAmount(""); setType(""); setCategory(""); setNote("");
    alert("هزینه با موفقیت ثبت شد");
  };

  const handleAmountChange = (e) => {
    const englishValue = toEnglishDigits(e.target.value).replace(/\D/g, "");
    setAmount(englishValue);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-gray-200 relative">
      <div>
        <label>تاریخ:</label>
        <DatePicker
          value={date}
          onChange={(d) => d && setDate(d.format("YYYY/MM/DD"))}
          calendar={persian}
          locale={persian_fa}
          inputClass="bg-gray-800 text-white p-2 rounded w-full"
        />
      </div>

      <div className="relative">
        <label>مبلغ هزینه:</label>
        <input
          type="text"
          value={formatForDisplay(amount)}
          onChange={handleAmountChange}
          className="bg-gray-800 text-white p-2 ps-14 rounded w-full"
          style={{ direction: "rtl" }}
        />
        <span className="absolute left-3 top-9 text-gray-400 text-sm pointer-events-none">تومان</span>
      </div>

      <div>
        <label>نوع هزینه (دلخواه):</label>
        <input
          type="text"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="bg-gray-800 text-white p-2 rounded w-full"
          placeholder="مثال: سوپرمارکت"
        />
      </div>

      <div>
        <label className="block mb-1">دسته‌بندی:</label>
        <CategorySelect value={category} onChange={setCategory} />
      </div>

      <div>
        <label>یادداشت (دلخواه):</label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="bg-gray-800 text-white p-2 rounded w-full"
          rows={2}
          placeholder="توضیح کوتاه..."
        />
      </div>

      <button className="bg-purple-600 px-4 py-2 rounded">ثبت</button>
    </form>
  );
};

export default AddExpense;
