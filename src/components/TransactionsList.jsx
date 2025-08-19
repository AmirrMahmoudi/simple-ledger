// import React, { useState } from "react";
// import { useFinance } from "../context/FinanceContext";
// import DatePicker from "react-multi-date-picker";
// import persian from "react-date-object/calendars/persian";
// import persian_fa from "react-date-object/locales/persian_fa";
// import {
//   formatForDisplay,
//   toEnglishDigits,
//   normalizeDateStr,
// } from "../utils/numberUtils";

// const TransactionsList = ({ filter = {} }) => {
//   const {
//     incomes,
//     expenses,
//     updateExpense,
//     deleteExpense,
//     updateIncome,
//     deleteIncome,
//   } = useFinance();

//   const unifyAndFilter = () => {
//     const arr = [
//       ...incomes.map((i) => ({
//         ...i,
//         _kind: "income",
//         _label: `درآمد (پوز:${i.pos || 0} - نقد:${i.cash || 0})`,
//         _amount: Number(i.pos || 0) + Number(i.cash || 0),
//       })),
//       ...expenses.map((e) => ({
//         ...e,
//         _kind: "expense",
//         _label: e.type || "هزینه",
//         _amount: Number(e.amount || 0),
//       })),
//     ];

//     const sStart = normalizeDateStr(filter.startDate || "");
//     const sEnd = normalizeDateStr(filter.endDate || "");
//     const q = (filter.q || "").toLowerCase();
//     const typeFilter = (filter.type || "").toLowerCase();

//     let out = arr;
//     if (filter.kind && filter.kind !== "both") {
//       out = out.filter((r) => r._kind === filter.kind);
//     }
//     if (q) {
//       out = out.filter((r) =>
//         ((r.type || r._label || "") + "").toString().toLowerCase().includes(q)
//       );
//     }
//     if (typeFilter) {
//       out = out.filter((r) => (r.type || "").toLowerCase() === typeFilter);
//     }
//     if (sStart) {
//       out = out.filter((r) => normalizeDateStr(r.date || "") >= sStart);
//     }
//     if (sEnd) {
//       out = out.filter((r) => normalizeDateStr(r.date || "") <= sEnd);
//     }

//     out.sort(
//       (a, b) => (b.date || "").localeCompare(a.date || "") || b.id - a.id
//     );
//     return out;
//   };

//   const list = unifyAndFilter();

//   // editing state
//   const [editing, setEditing] = useState(null); // { id, kind }
//   const [editDate, setEditDate] = useState("");
//   const [editType, setEditType] = useState("");

//   // for expense single amount
//   const [editAmountDisplay, setEditAmountDisplay] = useState("");
//   const [editAmountRaw, setEditAmountRaw] = useState("");

//   // for income pos / cash
//   const [editPosDisplay, setEditPosDisplay] = useState("");
//   const [editPosRaw, setEditPosRaw] = useState("");
//   const [editCashDisplay, setEditCashDisplay] = useState("");
//   const [editCashRaw, setEditCashRaw] = useState("");

//   const startEdit = (item) => {
//     setEditing({ id: item.id, kind: item._kind });
//     setEditDate(item.date || "");
//     setEditType(item.type || "");
//     if (item._kind === "income") {
//       setEditPosRaw(String(item.pos || 0));
//       setEditPosDisplay(formatForDisplay(String(item.pos || 0)));
//       setEditCashRaw(String(item.cash || 0));
//       setEditCashDisplay(formatForDisplay(String(item.cash || 0)));
//       // clear expense fields
//       setEditAmountRaw("");
//       setEditAmountDisplay("");
//     } else {
//       setEditAmountRaw(String(item.amount || item._amount || 0));
//       setEditAmountDisplay(
//         formatForDisplay(String(item.amount || item._amount || 0))
//       );
//       // clear income fields
//       setEditPosRaw("");
//       setEditPosDisplay("");
//       setEditCashRaw("");
//       setEditCashDisplay("");
//     }
//   };

//   const cancelEdit = () => {
//     setEditing(null);
//     setEditDate("");
//     setEditAmountDisplay("");
//     setEditAmountRaw("");
//     setEditType("");
//     setEditPosDisplay("");
//     setEditPosRaw("");
//     setEditCashDisplay("");
//     setEditCashRaw("");
//   };

//   const handleEditAmountChange = (e) => {
//     const eng = toEnglishDigits(e.target.value).replace(/\D/g, "");
//     setEditAmountRaw(eng);
//     setEditAmountDisplay(eng ? formatForDisplay(eng) : "");
//   };

//   const handleEditPosChange = (e) => {
//     const eng = toEnglishDigits(e.target.value).replace(/\D/g, "");
//     setEditPosRaw(eng);
//     setEditPosDisplay(eng ? formatForDisplay(eng) : "");
//   };
//   const handleEditCashChange = (e) => {
//     const eng = toEnglishDigits(e.target.value).replace(/\D/g, "");
//     setEditCashRaw(eng);
//     setEditCashDisplay(eng ? formatForDisplay(eng) : "");
//   };

//   const saveEdit = async () => {
//     if (!editing) return;
//     const { id, kind } = editing;
//     if (!editDate) {
//       alert("لطفاً تاریخ را وارد کنید.");
//       return;
//     }

//     if (kind === "expense") {
//       if (!editAmountRaw) {
//         alert("مقدار هزینه را وارد کنید.");
//         return;
//       }
//       await updateExpense(id, {
//         date: editDate,
//         amount: Number(editAmountRaw),
//         type: editType,
//       });
//     } else {
//       // income
//       const posNum = Number(editPosRaw || 0);
//       const cashNum = Number(editCashRaw || 0);
//       if (!posNum && !cashNum) {
//         alert("حداقل یکی از مبالغ پوز یا نقدی را وارد کنید.");
//         return;
//       }
//       await updateIncome(id, { date: editDate, pos: posNum, cash: cashNum });
//     }
//     cancelEdit();
//   };

//   const handleDelete = async (item) => {
//     if (!confirm("مطمئنی حذف کنی؟")) return;
//     if (item._kind === "expense") {
//       await deleteExpense(item.id);
//     } else {
//       await deleteIncome(item.id);
//     }
//   };

//   return (
//     <div className="space-y-3">
//       {list.length === 0 && (
//         <div className="text-gray-400">هیچ تراکنشی پیدا نشد.</div>
//       )}
//       {list.map((it) => (
//         <div
//           key={`${it._kind}-${it.id}`}
//           className="bg-gray-800 p-3 rounded flex items-center justify-between gap-4">
//           <div className="flex-1">
//             <div className="text-sm text-gray-300">{it.date || "-"}</div>
//             <div className="font-semibold text-white">{it._label}</div>
//             <div className="text-gray-400">
//               {formatForDisplay(String(it._amount))} تومان
//             </div>
//           </div>

//           <div className="flex items-center gap-2">
//             {editing && editing.id === it.id && editing.kind === it._kind ? (
//               <>
//                 <div className="w-40">
//                   <DatePicker
//                     value={editDate}
//                     onChange={(d) =>
//                       d ? setEditDate(d.format("YYYY/MM/DD")) : setEditDate("")
//                     }
//                     calendar={persian}
//                     locale={persian_fa}
//                     inputClass="bg-gray-700 text-white p-1 rounded w-full text-sm"
//                   />
//                 </div>

//                 {it._kind === "expense" ? (
//                   <>
//                     <input
//                       type="text"
//                       value={editAmountDisplay}
//                       onChange={handleEditAmountChange}
//                       className="bg-gray-700 text-white p-1 rounded w-28 text-left text-sm"
//                       style={{ direction: "ltr" }}
//                     />
//                     <input
//                       type="text"
//                       value={editType}
//                       onChange={(e) => setEditType(e.target.value)}
//                       className="bg-gray-700 text-white p-1 rounded w-32 text-sm"
//                     />
//                   </>
//                 ) : (
//                   // income: pos and cash
//                   <>
//                     <input
//                       type="text"
//                       value={editPosDisplay}
//                       onChange={handleEditPosChange}
//                       className="bg-gray-700 text-white p-1 rounded w-28 text-left text-sm"
//                       style={{ direction: "ltr" }}
//                       placeholder="پوز"
//                     />
//                     <input
//                       type="text"
//                       value={editCashDisplay}
//                       onChange={handleEditCashChange}
//                       className="bg-gray-700 text-white p-1 rounded w-28 text-left text-sm"
//                       style={{ direction: "ltr" }}
//                       placeholder="نقدی"
//                     />
//                   </>
//                 )}

//                 <button
//                   onClick={saveEdit}
//                   className="bg-green-600 px-2 py-1 rounded text-sm">
//                   ذخیره
//                 </button>
//                 <button
//                   onClick={cancelEdit}
//                   className="bg-gray-600 px-2 py-1 rounded text-sm">
//                   انصراف
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button
//                   onClick={() => startEdit(it)}
//                   className="bg-blue-600 px-2 py-1 rounded text-sm">
//                   ویرایش
//                 </button>
//                 <button
//                   onClick={() => handleDelete(it)}
//                   className="bg-red-600 px-2 py-1 rounded text-sm">
//                   حذف
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default TransactionsList;

import React, { useState } from "react";
import { useFinance } from "../context/FinanceContext";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { formatForDisplay, toEnglishDigits, normalizeDateStr } from "../utils/numberUtils";
import CategorySelect from "./CategorySelect";

const TransactionsList = ({ filter = {} }) => {
  const {
    incomes, expenses, updateExpense, deleteExpense, updateIncome, deleteIncome,
  } = useFinance();

  const unifyAndFilter = () => {
    const arr = [
      ...incomes.map((i) => ({
        ...i,
        _kind: "income",
        _label: `درآمد (پوز:${i.pos || 0} - نقد:${i.cash || 0})`,
        _amount: Number(i.pos || 0) + Number(i.cash || 0),
      })),
      ...expenses.map((e) => ({
        ...e,
        _kind: "expense",
        _label: e.type || "هزینه",
        _amount: Number(e.amount || 0),
      })),
    ];

    const sStart = normalizeDateStr(filter.startDate || "");
    const sEnd = normalizeDateStr(filter.endDate || "");
    const q = (filter.q || "").toLowerCase();
    const typeFilter = (filter.type || "").toLowerCase();
    const categoryFilter = (filter.category || "").toLowerCase();

    let out = arr;
    if (filter.kind && filter.kind !== "both") {
      out = out.filter((r) => r._kind === filter.kind);
    }
    if (q) {
      out = out.filter((r) =>
        (
          ((r.type || r._label || "") + " " + (r.note || "") + " " + (r.category || ""))
            .toString()
            .toLowerCase()
        ).includes(q)
      );
    }
    if (typeFilter) {
      out = out.filter((r) => (r.type || "").toLowerCase() === typeFilter);
    }
    if (categoryFilter) {
      out = out.filter((r) => (r.category || "").toLowerCase() === categoryFilter);
    }
    if (sStart) {
      out = out.filter((r) => normalizeDateStr(r.date || "") >= sStart);
    }
    if (sEnd) {
      out = out.filter((r) => normalizeDateStr(r.date || "") <= sEnd);
    }

    out.sort((a, b) => (b.date || "").localeCompare(a.date || "") || b.id - a.id);
    return out;
  };

  const list = unifyAndFilter();

  // editing state
  const [editing, setEditing] = useState(null); // { id, kind }
  const [editDate, setEditDate] = useState("");
  const [editType, setEditType] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editNote, setEditNote] = useState("");

  const [editAmountDisplay, setEditAmountDisplay] = useState("");
  const [editAmountRaw, setEditAmountRaw] = useState("");

  const [editPosDisplay, setEditPosDisplay] = useState("");
  const [editPosRaw, setEditPosRaw] = useState("");
  const [editCashDisplay, setEditCashDisplay] = useState("");
  const [editCashRaw, setEditCashRaw] = useState("");

  const startEdit = (item) => {
    setEditing({ id: item.id, kind: item._kind });
    setEditDate(item.date || "");
    setEditType(item.type || "");
    setEditCategory(item.category || "");
    setEditNote(item.note || "");

    if (item._kind === "income") {
      setEditPosRaw(String(item.pos || 0));
      setEditPosDisplay(formatForDisplay(String(item.pos || 0)));
      setEditCashRaw(String(item.cash || 0));
      setEditCashDisplay(formatForDisplay(String(item.cash || 0)));
      setEditAmountRaw(""); setEditAmountDisplay("");
    } else {
      setEditAmountRaw(String(item.amount || item._amount || 0));
      setEditAmountDisplay(formatForDisplay(String(item.amount || item._amount || 0)));
      setEditPosRaw(""); setEditPosDisplay(""); setEditCashRaw(""); setEditCashDisplay("");
    }
  };

  const cancelEdit = () => {
    setEditing(null);
    setEditDate(""); setEditType(""); setEditCategory(""); setEditNote("");
    setEditAmountDisplay(""); setEditAmountRaw("");
    setEditPosDisplay(""); setEditPosRaw("");
    setEditCashDisplay(""); setEditCashRaw("");
  };

  const handleEditAmountChange = (e) => {
    const eng = toEnglishDigits(e.target.value).replace(/\D/g, "");
    setEditAmountRaw(eng);
    setEditAmountDisplay(eng ? formatForDisplay(eng) : "");
  };
  const handleEditPosChange = (e) => {
    const eng = toEnglishDigits(e.target.value).replace(/\D/g, "");
    setEditPosRaw(eng);
    setEditPosDisplay(eng ? formatForDisplay(eng) : "");
  };
  const handleEditCashChange = (e) => {
    const eng = toEnglishDigits(e.target.value).replace(/\D/g, "");
    setEditCashRaw(eng);
    setEditCashDisplay(eng ? formatForDisplay(eng) : "");
  };

  const saveEdit = async () => {
    if (!editing) return;
    const { id, kind } = editing;
    if (!editDate) {
      alert("لطفاً تاریخ را وارد کنید.");
      return;
    }

    if (kind === "expense") {
      if (!editAmountRaw) {
        alert("مقدار هزینه را وارد کنید.");
        return;
      }
      await updateExpense(id, {
        date: editDate,
        amount: Number(editAmountRaw),
        type: editType,
        category: editCategory,
        note: editNote,
      });
    } else {
      const posNum = Number(editPosRaw || 0);
      const cashNum = Number(editCashRaw || 0);
      if (!posNum && !cashNum) {
        alert("حداقل یکی از مبالغ پوز یا نقدی را وارد کنید.");
        return;
      }
      await updateIncome(id, {
        date: editDate,
        pos: posNum,
        cash: cashNum,
        note: editNote,
      });
    }
    cancelEdit();
  };

  const handleDelete = async (item) => {
    if (!confirm("مطمئنی حذف کنی؟")) return;
    if (item._kind === "expense") await deleteExpense(item.id);
    else await deleteIncome(item.id);
  };

  return (
    <div className="space-y-3">
      {list.length === 0 && <div className="text-gray-400">هیچ تراکنشی پیدا نشد.</div>}
      {list.map((it) => (
        <div key={`${it._kind}-${it.id}`} className="bg-gray-800 p-3 rounded flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="text-sm text-gray-300">{it.date || "-"}</div>
            <div className="font-semibold text-white">{it._label}</div>

            <div className="text-gray-400 flex flex-wrap gap-2 mt-1">
              {it.category && <span className="bg-gray-700 px-2 py-0.5 rounded text-xs">دسته: {it.category}</span>}
              {it.type && <span className="bg-gray-700 px-2 py-0.5 rounded text-xs">نوع: {it.type}</span>}
            </div>

            {it.note ? (
              <div className="text-gray-300 text-sm mt-2">یادداشت: {it.note}</div>
            ) : null}

            <div className="text-gray-400 mt-2">
              {formatForDisplay(String(it._amount))} تومان
            </div>
          </div>

          <div className="flex items-center gap-2">
            {editing && editing.id === it.id && editing.kind === it._kind ? (
              <div className="flex flex-wrap items-center gap-2">
                <div className="w-40">
                  <DatePicker
                    value={editDate}
                    onChange={(d) => d ? setEditDate(d.format("YYYY/MM/DD")) : setEditDate("")}
                    calendar={persian}
                    locale={persian_fa}
                    inputClass="bg-gray-700 text-white p-1 rounded w-full text-sm"
                  />
                </div>

                {it._kind === "expense" ? (
                  <>
                    <input
                      type="text"
                      value={editAmountDisplay}
                      onChange={handleEditAmountChange}
                      className="bg-gray-700 text-white p-1 rounded w-28 text-left text-sm"
                      style={{ direction: "ltr" }}
                    />
                    <input
                      type="text"
                      value={editType}
                      onChange={(e) => setEditType(e.target.value)}
                      className="bg-gray-700 text-white p-1 rounded w-32 text-sm"
                      placeholder="نوع"
                    />
                    <CategorySelect value={editCategory} onChange={setEditCategory} />
                    <input
                      type="text"
                      value={editNote}
                      onChange={(e) => setEditNote(e.target.value)}
                      className="bg-gray-700 text-white p-1 rounded w-48 text-sm"
                      placeholder="یادداشت"
                    />
                  </>
                ) : (
                  <>
                    <input
                      type="text"
                      value={editPosDisplay}
                      onChange={handleEditPosChange}
                      className="bg-gray-700 text-white p-1 rounded w-28 text-left text-sm"
                      style={{ direction: "ltr" }}
                      placeholder="پوز"
                    />
                    <input
                      type="text"
                      value={editCashDisplay}
                      onChange={handleEditCashChange}
                      className="bg-gray-700 text-white p-1 rounded w-28 text-left text-sm"
                      style={{ direction: "ltr" }}
                      placeholder="نقدی"
                    />
                    <input
                      type="text"
                      value={editNote}
                      onChange={(e) => setEditNote(e.target.value)}
                      className="bg-gray-700 text-white p-1 rounded w-48 text-sm"
                      placeholder="یادداشت"
                    />
                  </>
                )}

                <button onClick={saveEdit} className="bg-green-600 px-2 py-1 rounded text-sm">ذخیره</button>
                <button onClick={cancelEdit} className="bg-gray-600 px-2 py-1 rounded text-sm">انصراف</button>
              </div>
            ) : (
              <>
                <button onClick={() => startEdit(it)} className="bg-blue-600 px-2 py-1 rounded text-sm">ویرایش</button>
                <button onClick={() => handleDelete(it)} className="bg-red-600 px-2 py-1 rounded text-sm">حذف</button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionsList;
