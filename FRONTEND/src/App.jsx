import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./Home";

function App() {
  return (
    <div>
      <NavBar />
      <Routes>
        <Route path="/portal/hariyalo-rajasthan/reports" element={<Home />} />
        {/* Redirect from root to target URL or handle other paths as needed */}
        <Route path="/" element={<Navigate to="/portal/hariyalo-rajasthan/reports" />} />
      </Routes>
    </div>
  );
}

export default App;