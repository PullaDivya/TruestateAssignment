import React, { useState } from "react";
import { addTransaction } from "../services/api.js";

export default function AddTransaction({ onAdd }) {
  const [CustomerName, setCustomerName] = useState("");
  const [PhoneNumber, setPhoneNumber] = useState("");
  const [FinalAmount, setFinalAmount] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const transaction = { CustomerName, PhoneNumber, FinalAmount: Number(FinalAmount) };
    const saved = await addTransaction(transaction);
    onAdd(saved);
    setCustomerName(""); setPhoneNumber(""); setFinalAmount("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Customer Name" value={CustomerName} onChange={e => setCustomerName(e.target.value)} required />
      <input placeholder="Phone Number" value={PhoneNumber} onChange={e => setPhoneNumber(e.target.value)} required />
      <input placeholder="Final Amount" type="number" value={FinalAmount} onChange={e => setFinalAmount(e.target.value)} required />
      <button type="submit">Add</button>
    </form>
  );
}




