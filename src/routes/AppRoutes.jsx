import { Routes, Route } from "react-router-dom";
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
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
      <Route path="/browse" element={<ProtectedRoute><Browse /></ProtectedRoute>} />
      <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
      <Route path="/book/*" element={<ProtectedRoute><BookDetail /></ProtectedRoute>} />
    </Routes>
  );
}

export default AppRoutes;