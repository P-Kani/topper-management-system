import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TopperList from "./TopperList";
import AddTopper from "./AddTopper";
import "./App.css";

function App() {
  const [toppers, setToppers] = useState([]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<TopperList toppers={toppers} setToppers={setToppers} />} />
        <Route path="/add" element={<AddTopper toppers={toppers} setToppers={setToppers} />} />
      </Routes>
    </Router>
  );
}

export default App;
