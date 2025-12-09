import React, { useMemo, useState } from "react";
import { deleteTransaction } from "../services/api.js";

export default function TransactionList({ transactions, setTransactions, filters, search }) {
  const [sortField, setSortField] = useState("Date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const filtered = useMemo(() => {
    let data = [...transactions];

    if (search) {
      const s = search.toLowerCase();
      data = data.filter(t =>
        (t.CustomerName && t.CustomerName.toLowerCase().includes(s)) ||
        (t.PhoneNumber && t.PhoneNumber.includes(s))
      );
    }

    Object.keys(filters).forEach(key => {
      if (filters[key]) data = data.filter(t => t[key] === filters[key]);
    });

    return data;
  }, [transactions, filters, search]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let aVal = a[sortField] ?? "";
      let bVal = b[sortField] ?? "";
      if (sortField === "CustomerName") { aVal = aVal.toLowerCase(); bVal = bVal.toLowerCase(); }
      if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
      if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  }, [filtered, sortField, sortOrder]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, page]);

  const totalPages = Math.ceil(sorted.length / pageSize);

  const handleDelete = async (id) => {
    await deleteTransaction(id);
    setTransactions(prev => prev.filter(t => t._id !== id));
  };

  return (
    <div>
      <div>
        <label>Sort by: </label>
        <select value={sortField} onChange={e => setSortField(e.target.value)}>
          <option value="Date">Date</option>
          <option value="CustomerName">Customer Name</option>
          <option value="FinalAmount">Amount</option>
        </select>
        <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
          <option value="asc">Asc</option>
          <option value="desc">Desc</option>
        </select>
      </div>

      <ul>
        {paginated.map(t => (
          <li key={t._id}>
            {t.CustomerName || "No Name"} - {t.FinalAmount != null ? t.FinalAmount : 0}
            <button onClick={() => handleDelete(t._id)}>Delete</button>
          </li>
        ))}
      </ul>

      <div>
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button>
        <span> Page {page} of {totalPages} </span>
        <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
}





