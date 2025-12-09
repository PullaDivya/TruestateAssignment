import React, { useState, useEffect } from "react";
import TransactionList from "./components/TransactionList.jsx";
import AddTransaction from "./components/AddTransaction.jsx";
import FilterPanel from "./components/FilterPanel.jsx";
import { getTransactions } from "./services/api.js";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [filters, setFilters] = useState({});
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getTransactions();
        setTransactions(data);
      } catch (err) {
        console.error("Error fetching transactions:", err);
      }
    };
    fetchData();
  }, []);

  const handleAdd = (transaction) => setTransactions(prev => [...prev, transaction]);

  return (
    <div>
      <h1>TruEstate Sales Management</h1>
      <AddTransaction onAdd={handleAdd} />
      <FilterPanel filters={filters} setFilters={setFilters} search={search} setSearch={setSearch} />
      <TransactionList transactions={transactions} setTransactions={setTransactions} filters={filters} search={search} />
    </div>
  );
}





