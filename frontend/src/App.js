import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import UserHome from "./pages/UserHome";
import Wishlist from "./pages/Wishlist";
import Navbar from "./components/Navbar";

function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );
  const [showRegister, setShowRegister] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  // 🔐 BELUM LOGIN
  if (!user) {
    return showRegister ? (
      <Register onSuccess={() => setShowRegister(false)} />
    ) : (
      <Login
        onLogin={setUser}
        onSwitch={() => setShowRegister(true)}
      />
    );
  }

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={handleLogout} />

      <Routes>
        {/* ADMIN */}
        {user.role === "admin" && (
          <Route path="/" element={<AdminDashboard />} />
        )}

        {/* USER */}
        {user.role === "user" && (
          <>
            <Route path="/" element={<UserHome user={user} />} />
            <Route
              path="/wishlist"
              element={<Wishlist user={user} />}
            />
          </>
        )}

        {/* JIKA URL TIDAK VALID */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
