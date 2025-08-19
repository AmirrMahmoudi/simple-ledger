import React, { useState } from "react";

import TransactionsList from "../components/TransactionsList";
import Filters from "../components/Filters";
import Summary from "../components/Summary";
import AddExpense from "./AddExpense";
import AddIncome from "./AddIncome";

const HomePage = () => {
  const [filter, setFilter] = useState({
    startDate: "",
    endDate: "",
    q: "",
    kind: "both",
    type: "",
  });

  return (
    <div className="p-6 space-y-6 text-gray-200">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="md:w-1/2 space-y-4">
          <div className="bg-gray-900 p-4 rounded">
            <h3 className="font-bold mb-3">ثبت هزینه</h3>
            <AddExpense />
          </div>

          <div className="bg-gray-900 p-4 rounded">
            <h3 className="font-bold mb-3">ثبت درآمد</h3>
            <AddIncome />
          </div>
        </div>

        <div className="md:w-1/2 space-y-4">
          <Summary filter={filter} />
          <Filters onChange={(f) => setFilter(f)} />
        </div>
      </div>

      <div className="bg-gray-900 p-4 rounded">
        <h3 className="font-bold mb-3">تراکنش‌ها</h3>
        <TransactionsList filter={filter} />
      </div>
    </div>
  );
};

export default HomePage;
