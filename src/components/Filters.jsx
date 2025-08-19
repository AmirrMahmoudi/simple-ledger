// // src/components/Filters.jsx
// import React, { useState } from "react";
// import DatePicker from "react-multi-date-picker";
// import persian from "react-date-object/calendars/persian";
// import persian_fa from "react-date-object/locales/persian_fa";

// const Filters = ({ onChange }) => {
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [q, setQ] = useState("");
//   const [kind, setKind] = useState("both");
//   const [type, setType] = useState("");

//   const apply = () => {
//     onChange({ startDate, endDate, q, kind, type });
//   };

//   const clearAll = () => {
//     setStartDate("");
//     setEndDate("");
//     setQ("");
//     setKind("both");
//     setType("");
//     onChange({ startDate: "", endDate: "", q: "", kind: "both", type: "" });
//   };

//   return (
//     <div className="bg-gray-900 p-4 rounded space-y-3">
//       <div className="flex gap-2">
//         <div className="w-48">
//           <label className="block mb-1 text-gray-300 text-sm">از تاریخ</label>
//           <DatePicker
//             value={startDate}
//             onChange={(d) => d ? setStartDate(d.format("YYYY/MM/DD")) : setStartDate("")}
//             calendar={persian}
//             locale={persian_fa}
//             inputClass="bg-gray-800 text-white p-2 rounded w-full text-sm"
//           />
//         </div>
//         <div className="w-48">
//           <label className="block mb-1 text-gray-300 text-sm">تا تاریخ</label>
//           <DatePicker
//             value={endDate}
//             onChange={(d) => d ? setEndDate(d.format("YYYY/MM/DD")) : setEndDate("")}
//             calendar={persian}
//             locale={persian_fa}
//             inputClass="bg-gray-800 text-white p-2 rounded w-full text-sm"
//           />
//         </div>

//         <div className="flex-1">
//           <label className="block mb-1 text-gray-300 text-sm">جستجو</label>
//           <input
//             type="text"
//             value={q}
//             onChange={(e) => setQ(e.target.value)}
//             className="bg-gray-800 text-white p-2 rounded w-full text-sm"
//             placeholder="جستجو در نوع/توضیحات..."
//           />
//         </div>
//       </div>

//       <div className="flex gap-2 items-end">
//         <div>
//           <label className="block mb-1 text-gray-300 text-sm">نوع تراکنش</label>
//           <select
//             value={kind}
//             onChange={(e) => setKind(e.target.value)}
//             className="bg-gray-800 text-white p-2 rounded text-sm">
//             <option value="both">همه</option>
//             <option value="income">درآمد</option>
//             <option value="expense">هزینه</option>
//           </select>
//         </div>

//         <div>
//           <label className="block mb-1 text-gray-300 text-sm">فیلتر نوع هزینه</label>
//           <input
//             type="text"
//             value={type}
//             onChange={(e) => setType(e.target.value)}
//             className="bg-gray-800 text-white p-2 rounded w-48 text-sm"
//             placeholder="مثال: سوپرمارکت"
//           />
//         </div>

//         <div className="ml-auto flex gap-2">
//           <button onClick={apply} className="bg-blue-600 px-3 py-2 rounded text-sm">اعمال</button>
//           <button onClick={clearAll} className="bg-gray-700 px-3 py-2 rounded text-sm">پاک‌سازی</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Filters;

import React, { useState } from "react";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import CategorySelect from "./CategorySelect";

const Filters = ({ onChange }) => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("both");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");

  const apply = () => {
    onChange({ startDate, endDate, q, kind, type, category });
  };

  const clearAll = () => {
    setStartDate(""); setEndDate(""); setQ(""); setKind("both"); setType(""); setCategory("");
    onChange({ startDate: "", endDate: "", q: "", kind: "both", type: "", category: "" });
  };

  return (
    <div className="bg-gray-900 p-4 rounded space-y-3">
      <div className="flex gap-2 flex-wrap">
        <div className="w-48">
          <label className="block mb-1 text-gray-300 text-sm">از تاریخ</label>
          <DatePicker
            value={startDate}
            onChange={(d) => d ? setStartDate(d.format("YYYY/MM/DD")) : setStartDate("")}
            calendar={persian}
            locale={persian_fa}
            inputClass="bg-gray-800 text-white p-2 rounded w-full text-sm"
          />
        </div>
        <div className="w-48">
          <label className="block mb-1 text-gray-300 text-sm">تا تاریخ</label>
          <DatePicker
            value={endDate}
            onChange={(d) => d ? setEndDate(d.format("YYYY/MM/DD")) : setEndDate("")}
            calendar={persian}
            locale={persian_fa}
            inputClass="bg-gray-800 text-white p-2 rounded w-full text-sm"
          />
        </div>

        <div className="flex-1 min-w-[12rem]">
          <label className="block mb-1 text-gray-300 text-sm">جستجو</label>
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="bg-gray-800 text-white p-2 rounded w-full text-sm"
            placeholder="جستجو در نوع/توضیحات/یادداشت..."
          />
        </div>
      </div>

      <div className="flex gap-2 items-end flex-wrap">
        <div>
          <label className="block mb-1 text-gray-300 text-sm">نوع تراکنش</label>
          <select
            value={kind}
            onChange={(e) => setKind(e.target.value)}
            className="bg-gray-800 text-white p-2 rounded text-sm"
          >
            <option value="both">همه</option>
            <option value="income">درآمد</option>
            <option value="expense">هزینه</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 text-gray-300 text-sm">فیلتر نوع هزینه</label>
          <input
            type="text"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="bg-gray-800 text-white p-2 rounded w-48 text-sm"
            placeholder="مثال: سوپرمارکت"
          />
        </div>

        <div>
          <label className="block mb-1 text-gray-300 text-sm">دسته‌بندی</label>
          <CategorySelect value={category} onChange={setCategory} />
        </div>

        <div className="ml-auto flex gap-2">
          <button onClick={apply} className="bg-blue-600 px-3 py-2 rounded text-sm">اعمال</button>
          <button onClick={clearAll} className="bg-gray-700 px-3 py-2 rounded text-sm">پاک‌سازی</button>
        </div>
      </div>
    </div>
  );
};

export default Filters;
