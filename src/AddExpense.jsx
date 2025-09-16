import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './styles.css';

function AddExpense() {
  const [expenses, setExpenses] = useState([]);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newExpense = { id: Date.now(), name, amount };
    setExpenses([...expenses, newExpense]);
    setName('');
    setAmount('');
  };

  const handleViewExpenses = () => {
    navigate('/view-expenses', { state: { expenses } });
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Add Expense</h1>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="form-group mb-3">
          <label htmlFor="name">Expense Name:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-control"
          />
        </div>
        <div className="form-group mb-3">
          <label htmlFor="amount">Expense Amount:</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="form-control"
          />
        </div>
        <button type="submit" className="btn btn-primary me-2">
          Add Expense
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleViewExpenses}>
          View Expenses
        </button>
      </form>
    </div>
  );
}

export default AddExpense;