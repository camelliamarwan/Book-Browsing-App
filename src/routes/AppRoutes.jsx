import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Home from "../pages/Home";
import Browse from "../pages/Browse";
import Profile from "../pages/Profile";
import Cart from "../pages/Cart";
import BookDetail from "../pages/BookDetail";
import ProtectedRoute from "../components/ProtectedRoute";
import Checkout from "../pages/Checkout";

function AppRoutes() {
  return (
    <Routes>
      {/* Default landing page */}
      <Route path="/" element={<Navigate to="/home" replace />} />

      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
      <Route path="/browse" element={<Browse />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/book/*" element={<BookDetail />} />

      {/* Protected routes */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;