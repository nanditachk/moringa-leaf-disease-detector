import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ProblemPage from "./pages/ProblemPage";
import CNNExplanation from "./pages/CNNExplanation";
import TryItYourself from "./pages/TryItYourself";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/problem" element={<ProblemPage />} />
        <Route path="/cnn" element={<CNNExplanation />} />
        <Route path="/try" element={<TryItYourself />} />
      </Routes>
    </Router>
  );
}

export default App;
