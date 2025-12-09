const API_URL = "http://localhost:4000/api/transactions";

// Fetch all transactions
export const getTransactions = async () => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch transactions");
  return res.json();
};

// Add a transaction
export const addTransaction = async (transaction) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(transaction),
  });
  if (!res.ok) throw new Error("Failed to add transaction");
  return res.json();
};

// Delete a transaction
export const deleteTransaction = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete transaction");
  return res.json();
};





