// import React, { useMemo, useState } from "react";
// import { useFinance } from "../context/FinanceContext";

// const CategorySelect = ({
//   value,
//   onChange,
//   placeholder = "انتخاب دسته‌بندی",
// }) => {
//   const { categories, addCategory } = useFinance();
//   const [custom, setCustom] = useState("");

//   const options = useMemo(
//     () => (categories || []).map((c) => c.name),
//     [categories]
//   );

//   const handleAdd = async () => {
//     const name = (custom || "").trim();
//     if (!name) return;
//     await addCategory(name);
//     onChange?.(name);
//     setCustom("");
//   };

//   return (
//     <div className="flex gap-2 items-center">
//       <select
//         value={value || ""}
//         onChange={(e) => onChange?.(e.target.value)}
//         className="bg-gray-800 text-white p-2 rounded min-w-[12rem] text-sm">
//         <option value="">- بدون دسته -</option>
//         {options.map((n) => (
//           <option key={n} value={n}>
//             {n}
//           </option>
//         ))}
//       </select>

//       <input
//         type="text"
//         value={custom}
//         onChange={(e) => setCustom(e.target.value)}
//         placeholder="دسته جدید..."
//         className="bg-gray-800 text-white p-2 rounded text-sm"
//       />
//       <button
//         type="button"
//         onClick={handleAdd}
//         className="bg-blue-600 px-3 py-2 rounded text-sm">
//         افزودن
//       </button>
//     </div>
//   );
// };

// export default CategorySelect;

// import React, { useState } from "react";
// import { useFinance } from "../context/FinanceContext";

// const CategorySelect = ({
//   value,
//   onChange,
//   placeholder = "انتخاب دسته‌بندی",
// }) => {
//   const { categories, addCategory } = useFinance();
//   const [custom, setCustom] = useState("");

//   const handleAdd = async () => {
//     const name = (custom || "").trim();
//     if (!name) return;
//     const result = await addCategory(name);
//     if (result) {
//       onChange?.(result.name); // استفاده از name برگشتی
//       setCustom("");
//     }
//   };

//   return (
//     <div className="flex gap-2 items-center">
//       <select
//         value={value || ""}
//         onChange={(e) => onChange?.(e.target.value)}
//         className="bg-gray-800 text-white p-2 rounded min-w-[12rem] text-sm"
//       >
//         <option value="">- بدون دسته -</option>
//         {categories.map((cat) => (
//           <option key={cat.id} value={cat.name}>
//             {cat.name}
//           </option>
//         ))}
//       </select>

//       <input
//         type="text"
//         value={custom}
//         onChange={(e) => setCustom(e.target.value)}
//         placeholder="دسته جدید..."
//         className="bg-gray-800 text-white p-2 rounded text-sm"
//       />
//       <button
//         type="button"
//         onClick={handleAdd}
//         className="bg-blue-600 px-3 py-2 rounded text-sm"
//       >
//         افزودن
//       </button>
//     </div>
//   );
// };

// export default CategorySelect;

// src/components/CategorySelect.js
import React, { useState } from "react";
import { useFinance } from "../context/FinanceContext";

const CategorySelect = ({
  value,
  onChange,
  placeholder = "انتخاب دسته‌بندی",
}) => {
  const { categories, addCategory } = useFinance();
  const [custom, setCustom] = useState("");

  const handleAdd = async () => {
    const name = custom.trim();
    if (!name) return;
    const result = await addCategory(name);
    if (result) {
      onChange?.(result.name);
      setCustom("");
    }
  };

  const uniqueCategories = Array.from(
    new Map(
      categories.map((cat) => [cat.name.toLowerCase().trim(), cat])
    ).values()
  );

  return (
    <div className="flex gap-2 items-center">
      <select
        value={value || ""}
        onChange={(e) => onChange?.(e.target.value)}
        className="bg-gray-800 text-white p-2 rounded min-w-[12rem] text-sm">
        <option value="">- بدون دسته -</option>
        {uniqueCategories.map((cat) => (
          <option key={cat.id} value={cat.name}>
            {cat.name}
          </option>
        ))}
      </select>

      <input
        type="text"
        value={custom}
        onChange={(e) => setCustom(e.target.value)}
        placeholder="دسته جدید..."
        className="bg-gray-800 text-white p-2 rounded text-sm"
      />
      <button
        type="button"
        onClick={handleAdd}
        className="bg-blue-600 px-3 py-2 rounded text-sm">
        افزودن
      </button>
    </div>
  );
};

export default CategorySelect;
