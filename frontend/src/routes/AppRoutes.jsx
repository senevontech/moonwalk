import { Routes, Route } from "react-router-dom";

import Home from "../pages/user/Home";
import Shop from "../pages/user/Shop";
import Category from "../pages/user/Category";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Main Shop */}
      <Route path="/shop" element={<Shop />} />

      {/* Category Pages */}
      <Route path="/shop/:category" element={<Category />} />
    </Routes>
  );
}
