import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AnalyzeSingle from "./pages/AnalyzeSingle";
import AnalyzeBulk from "./pages/AnalyzeBulk";
import Dashboard from "./pages/Dashboard";
import Header from "./components/Header";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="app-container d-flex flex-column min-vh-100">
      <Router>
        <Header />
        <div className="main-content flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/analyze-single" element={<AnalyzeSingle />} />
            <Route path="/analyze-bulk" element={<AnalyzeBulk />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>
      </Router>
      <Footer />
    </div>
  );
};

export default App;
