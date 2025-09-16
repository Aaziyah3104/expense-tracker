import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './styles.css';

function ViewExpenses() {
  const location = useLocation();
  const navigate = useNavigate();
  const { expenses } = location.state;
  const [editedExpenses, setEditedExpenses] = useState(expenses);
  const [editingId, setEditingId] = useState(null);
  const [editedName, setEditedName] = useState('');
  const [editedAmount, setEditedAmount] = useState('');

  const handleDelete = (id) => {
    setEditedExpenses(editedExpenses.filter((expense) => expense.id !== id));
  };

  const handleEdit = (id, name, amount) => {
    setEditingId(id);
    setEditedName(name);
    setEditedAmount(amount);
  };

  const handleSaveEdit = (id) => {
    setEditedExpenses(
      editedExpenses.map((expense) =>
        expense.id === id ? { id, name: editedName, amount: editedAmount } : expense
      )
    );
    setEditingId(null);
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">View Expenses</h1>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Expense Name</th>
            <th>Expense Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {editedExpenses.map((expense) => (
            <tr key={expense.id}>
              <td>
                {editingId === expense.id ? (
                  <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                  />
                ) : (
                  expense.name
                )}
              </td>
              <td>
                {editingId === expense.id ? (
                  <input
                    type="number"
                    value={editedAmount}
                    onChange={(e) => setEditedAmount(e.target.value)}
                  />
                ) : (
                  expense.amount
                )}
              </td>
              <td>
                {editingId === expense.id ? (
                  <>
                    <button
                      className="btn btn-primary me-2"
                      onClick={() => handleSaveEdit(expense.id)}
                    >
                      Save
                    </button>
                    <button
                      className="btn btn-secondary"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      className="btn btn-primary me-2"
                      onClick={() => handleEdit(expense.id, expense.name, expense.amount)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(expense.id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button className="btn btn-primary" onClick={() => navigate('/')}>
        Back to Add Expense
      </button>
    </div>
  );
}

export default ViewExpenses;