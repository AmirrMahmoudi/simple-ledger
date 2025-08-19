// import  { useState } from "react";
// import DatePicker from "react-multi-date-picker";
// import persian from "react-date-object/calendars/persian";
// import persian_fa from "react-date-object/locales/persian_fa";

// import { useFinance } from "../context/FinanceContext";
// import {
//   toEnglishDigits,
//   formatForDisplay,
//   normalizeDateStr,
// } from "../utils/numberUtils";

// const AddIncome = () => {
//   const { addIncome } = useFinance();
//   const [date, setDate] = useState("");
//   const [pos, setPos] = useState("");   // پوز
//   const [cash, setCash] = useState(""); // نقدی

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!date || !pos || !cash) return;

//     await addIncome({
//       date: normalizeDateStr(date),
//       pos: Number(pos),
//       cash: Number(cash),
//     });

//     setDate("");
//     setPos("");
//     setCash("");
//     alert("درآمد با موفقیت ثبت شد");
//   };

//   const handlePosChange = (e) => {
//     const englishValue = toEnglishDigits(e.target.value).replace(/\D/g, "");
//     setPos(englishValue);
//   };

//   const handleCashChange = (e) => {
//     const englishValue = toEnglishDigits(e.target.value).replace(/\D/g, "");
//     setCash(englishValue);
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

//       {/* درآمد پوز */}
//       <div className="relative">
//         <label>درآمد پوز:</label>
//         <input
//           type="text"
//           value={formatForDisplay(pos)}
//           onChange={handlePosChange}
//           className="bg-gray-800 text-white p-2 ps-14 rounded w-full"
//           style={{ direction: "rtl" }}
//         />
//         <span className="absolute left-3 top-9 text-gray-400 text-sm pointer-events-none">
//           تومان
//         </span>
//       </div>

//       {/* درآمد نقدی */}
//       <div className="relative">
//         <label>درآمد نقدی:</label>
//         <input
//           type="text"
//           value={formatForDisplay(cash)}
//           onChange={handleCashChange}
//           className="bg-gray-800 text-white p-2 ps-14 rounded w-full"
//           style={{ direction: "rtl" }}
//         />
//         <span className="absolute left-3 top-9 text-gray-400 text-sm pointer-events-none">
//           تومان
//         </span>
//       </div>

//       {/* دکمه */}
//       <button className="bg-purple-600 px-4 py-2 rounded">ثبت</button>
//     </form>
//   );
// };

// export default AddIncome;

import { useState } from "react";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { useFinance } from "../context/FinanceContext";
import { toEnglishDigits, formatForDisplay, normalizeDateStr } from "../utils/numberUtils";

const AddIncome = () => {
  const { addIncome } = useFinance();
  const [date, setDate] = useState("");
  const [pos, setPos] = useState("");
  const [cash, setCash] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!date || (!pos && !cash)) return;

    await addIncome({
      date: normalizeDateStr(date),
      pos: Number(pos || 0),
      cash: Number(cash || 0),
      note,
    });

    setDate(""); setPos(""); setCash(""); setNote("");
    alert("درآمد با موفقیت ثبت شد");
  };

  const handlePosChange = (e) => {
    const v = toEnglishDigits(e.target.value).replace(/\D/g, "");
    setPos(v);
  };
  const handleCashChange = (e) => {
    const v = toEnglishDigits(e.target.value).replace(/\D/g, "");
    setCash(v);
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
        <label>درآمد پوز:</label>
        <input
          type="text"
          value={formatForDisplay(pos)}
          onChange={handlePosChange}
          className="bg-gray-800 text-white p-2 ps-14 rounded w-full"
          style={{ direction: "rtl" }}
          placeholder="پوز"
        />
        <span className="absolute left-3 top-9 text-gray-400 text-sm pointer-events-none">تومان</span>
      </div>

      <div className="relative">
        <label>درآمد نقدی:</label>
        <input
          type="text"
          value={formatForDisplay(cash)}
          onChange={handleCashChange}
          className="bg-gray-800 text-white p-2 ps-14 rounded w-full"
          style={{ direction: "rtl" }}
          placeholder="نقدی"
        />
        <span className="absolute left-3 top-9 text-gray-400 text-sm pointer-events-none">تومان</span>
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

export default AddIncome;
