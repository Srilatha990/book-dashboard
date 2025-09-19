import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AddBook from "./pages/AddBook";
import EditBook from "./pages/EditBook";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container-fluid mt-3">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add" element={<AddBook />} />
          <Route path="/edit/:id" element={<EditBook />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
