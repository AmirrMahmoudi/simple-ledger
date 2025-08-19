import { Route, Routes } from "react-router-dom";

import Layout from "./components/Layout/Layout";
import { FinanceProvider } from "./context/FinanceContext";
import { AddExpense, AddIncome, ChartsPage, HomePage } from "./pages";

import "./App.css";

const App = () => {
  return (
    <FinanceProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/add-income" element={<AddIncome />} />
          <Route path="add-expense" element={<AddExpense />} />
          <Route path="charts" element={<ChartsPage />} />
        </Routes>
      </Layout>
    </FinanceProvider>
  );
};

export default App;
