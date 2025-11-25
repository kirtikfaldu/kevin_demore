import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";

import "./App.css";   // <-- Yaha App.css import
import "bootstrap/dist/css/bootstrap.min.css";

import SubHeader from "./components/SubHeader";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <Router>
      <SubHeader />
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </Router>
  );
}

export default App;
