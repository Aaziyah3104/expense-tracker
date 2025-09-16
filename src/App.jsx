import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AddExpense from './AddExpense';
import ViewExpenses from './ViewExpenses';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AddExpense />} />
        <Route path="/view-expenses" element={<ViewExpenses />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;