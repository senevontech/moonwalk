import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  FiMenu,
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiX,
} from "react-icons/fi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const categoryItem =
    "text-sm font-semibold text-gray-200 hover:text-white transition";

  return (
    <>
      {/* ================= HEADER ================= */}
      <header className="bg-black sticky top-0 z-50 border-b border-white/10">
        <nav className="max-w-[1440px] mx-auto h-16 sm:h-18 lg:h-20 px-4 sm:px-6">

          {/* ================= MOBILE (<640px) ================= */}
          <div className="grid grid-cols-3 items-center h-full sm:hidden">

            {/* Left */}
            <div className="flex items-center gap-3 text-white">
              <button className="p-2" onClick={() => setOpen(true)}>
                <FiMenu size={22} />
              </button>
              <button className="p-2">
                <FiSearch size={20} />
              </button>
            </div>

            {/* Center */}
            <div className="flex justify-center">
              <Link
                to="/"
                className="text-lg font-bold tracking-widest text-white"
              >
                MOON<span className="text-gray-400">WALK</span>
              </Link>
            </div>

            {/* Right */}
            <div className="flex justify-end gap-3 text-white">
              <FiHeart size={20} />
              <FiShoppingCart size={20} />
              <FiUser size={20} />
            </div>
          </div>

          {/* ================= TABLET (640px–1023px) ================= */}
          <div className="hidden sm:flex lg:hidden items-center justify-between h-full">

            {/* Left */}
            <div className="flex items-center gap-4 text-white">
              <button className="p-2" onClick={() => setOpen(true)}>
                <FiMenu size={22} />
              </button>

              <Link
                to="/"
                className="text-lg font-bold tracking-widest"
              >
                MOON<span className="text-gray-400">WALK</span>
              </Link>
            </div>

            {/* Right */}
            <div className="flex items-center gap-5 text-white">
              <button className="p-2">
                <FiSearch size={20} />
              </button>
              <FiHeart size={20} />
              <FiShoppingCart size={20} />
              <FiUser size={20} />
            </div>
          </div>

          {/* ================= DESKTOP (≥1024px) ================= */}
          <div className="hidden lg:flex items-center justify-between h-full">

            {/* Left: Logo + Categories */}
            <div className="flex items-center gap-14">
              <Link
                to="/"
                className="text-xl font-bold tracking-widest text-white"
              >
                MOON<span className="text-gray-400">WALK</span>
              </Link>

              <div className="flex items-center gap-8">
                <NavLink to="/shop/new" className={categoryItem}>New</NavLink>
                <NavLink to="/shop/men" className={categoryItem}>Men</NavLink>
                <NavLink to="/shop/women" className={categoryItem}>Women</NavLink>
                <NavLink to="/shop/sports" className={categoryItem}>Sports</NavLink>
                <NavLink to="/shop/lifestyle" className={categoryItem}>Lifestyle</NavLink>
                <NavLink to="/shop/kids" className={categoryItem}>Kids</NavLink>
                <NavLink to="/shop/sale" className={categoryItem}>Sale</NavLink>
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-6 text-white">
              <div className="flex items-center gap-2 border border-white/40 rounded-md px-3 py-2">
                <FiSearch size={16} />
                <input
                  type="text"
                  placeholder="Search"
                  className="bg-transparent outline-none text-sm w-40 text-white placeholder-white/60"
                />
              </div>

              <FiHeart size={20} />
              <FiShoppingCart size={20} />
              <FiUser size={20} />
            </div>
          </div>
        </nav>
      </header>

      {/* ================= DRAWER (Mobile + Tablet) ================= */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/60">
          <aside className="w-80 h-full bg-black p-6">
            <div className="flex justify-between items-center mb-8 text-white">
              <span className="text-xl font-bold">
                MOON<span className="text-gray-400">WALK</span>
              </span>
              <button onClick={() => setOpen(false)}>
                <FiX size={24} />
              </button>
            </div>

            <nav className="flex flex-col gap-5 text-lg text-white">
              <NavLink to="/shop/new" onClick={() => setOpen(false)}>New</NavLink>
              <NavLink to="/shop/men" onClick={() => setOpen(false)}>Men</NavLink>
              <NavLink to="/shop/women" onClick={() => setOpen(false)}>Women</NavLink>
              <NavLink to="/shop/sports" onClick={() => setOpen(false)}>Sports</NavLink>
              <NavLink to="/shop/lifestyle" onClick={() => setOpen(false)}>Lifestyle</NavLink>
              <NavLink to="/shop/kids" onClick={() => setOpen(false)}>Kids</NavLink>
              <NavLink to="/shop/sale" onClick={() => setOpen(false)}>Sale</NavLink>

              <div className="border-t border-white/10 pt-6 mt-6 flex flex-col gap-4">
                <NavLink to="/wishlist">Wishlist</NavLink>
                <NavLink to="/cart">Cart</NavLink>
                <NavLink to="/login">Account</NavLink>
              </div>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
