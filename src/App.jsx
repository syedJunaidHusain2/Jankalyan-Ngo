import "./App.css";
import "./assets/styles/GlobalStyles.scss";
import Home from "./pages/Home";
import AdminPanel from "./modules/Admin/AdminPanel";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* The admin page shows its own login form and checks the session on the server. */}
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/login" element={<Navigate to="/admin" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
