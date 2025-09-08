import React, { useState } from "react";

const ExpenseAdd = () => {
  //States
  const [expenseInput, setExpenseInput] = useState("");
  const [incomeInput, setIncomeInput] = useState("");
  const [expense, setExpense] = useState(0);
  const [income, setIncome] = useState(0);

  //
  const handleAddExpense = () => {
    console.log("Expense Added:", expenseInput);
    setExpense((prev) => prev + Number(expenseInput));
    setExpenseInput(""); // clear input
  };

  const handleAddIncome = () => {
    console.log("Income Added:", incomeInput);
    setIncome((prev) => prev + Number(incomeInput));
    setIncomeInput("");
  };

  return (
    <div className="expense-tracker-container">
      <h2>Expense Tracker</h2>

      <input
        type="number"
        placeholder="Add Expense"
        value={expenseInput}
        onChange={(e) => setExpenseInput(e.target.value)}
      />
      <button type="submit" onClick={handleAddExpense}>
        Add Expense
      </button>

      <input
        type="number"
        placeholder="Add Income"
        value={incomeInput}
        onChange={(e) => setIncomeInput(e.target.value)}
      />
      <button type="submit" onClick={handleAddIncome}>
        Add Income
      </button>

      <div className="result-container">
        <p>Total Expense: {expense}</p>
        <p>Total Income: {income}</p>
      </div>
    </div>
  );
};

export default ExpenseAdd;
