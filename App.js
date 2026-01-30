import './App.css';

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PredictDisease from "./pages/PredictDisease";
import DirectBooking from "./pages/DirectBooking";
import TokenPage from "./pages/TokenPage";
import Emergency from "./pages/Emergency";
import Navbar from "./components/Navbar";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/predict" element={<PredictDisease />} />
        <Route path="/direct-booking" element={<DirectBooking />} />
        <Route path="/token" element={<TokenPage />} />
        <Route path="/emergency" element={<Emergency />} />
      </Routes>
    </Router>
  );
}

export default App;
