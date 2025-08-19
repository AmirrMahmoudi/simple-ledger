import React, { useState } from "react";

const TransactionForm = ({ type, onSubmit }) => {
  const [form, setForm] = useState({ title: "", amount: "", date: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, type }); // نوع تراکنش رو هم اضافه کن
    setForm({ title: "", amount: "", date: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        type="text"
        name="title"
        placeholder="عنوان"
        value={form.title}
        onChange={handleChange}
        className="w-full p-2 rounded bg-gray-800"
      />
      <input
        type="number"
        name="amount"
        placeholder="مبلغ"
        value={form.amount}
        onChange={handleChange}
        className="w-full p-2 rounded bg-gray-800"
      />
      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        className="w-full p-2 rounded bg-gray-800"
      />
      <button type="submit" className="bg-blue-500 px-4 py-2 rounded">
        {type === "expense" ? "ثبت هزینه" : "ثبت درآمد"}
      </button>
    </form>
  );
};

export default TransactionForm;
