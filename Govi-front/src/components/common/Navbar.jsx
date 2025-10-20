import React, { useState, useEffect } from "react";
import Button from "./Button";
import Searchbar from "./Searchbar";
import LanguageSwitcher from "./LanguageSwitcher";
import Notification from "./Notification";
import Login from "./Login";
import Cart from "./Cart";
import { FaBars } from "react-icons/fa6";
import { AiOutlineCloseSquare } from "react-icons/ai";
import { BiSearchAlt } from "react-icons/bi";
import mainlogo from "../../assets/mainlogo.png";
import { NavLink } from "react-router-dom";

/** Small helper: adds green highlight when the route is active */
const ActiveLink = ({ to, children, className = "" }) => (
  <NavLink
    to={to}
    end
    className={({ isActive }) =>
      [
        "relative inline-flex items-center",
        // persistent green when active
        isActive ? "text-green-700" : "text-inherit",
        className,
      ].join(" ")
    }
  >
    {({ isActive }) => (
      <>
        {children}
        {/* thin green underline when active */}
        <span
          className={`pointer-events-none absolute -bottom-1 left-2 right-2 h-[2px] rounded-full transition-opacity ${
            isActive ? "bg-green-600 opacity-100" : "opacity-0"
          }`}
        />
      </>
    )}
  </NavLink>
);

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // ✅ Lock body scroll when drawer is open (mobile)
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none"; // iOS extra
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* 🔝 Fixed Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 h-16 md:h-20 bg-gradient-to-r from-emerald-100 via-green-100 to-green-200 bg-opacity-90 backdrop-blur-md shadow-md">
        <div className="flex items-center justify-between h-full px-4 gap-4">
          {/* ☰ Toggle + Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden focus:outline-none"
            >
              <FaBars className="text-2xl text-gray-700 hover:text-green-600 transition" />
            </button>
            <img
              src={mainlogo}
              className="w-8 h-8 md:w-10 md:h-10 object-contain"
              alt="GoviMart Logo"
            />
          </div>

          {/* 🔍 Center Searchbar */}
          <div className="flex-1 max-w-2xl px-2">
            <Searchbar />
          </div>

          {/* ✅ Desktop Navigation (active stays green) */}
          <div className="hidden lg:flex items-center gap-4">
            <ActiveLink to="/">
              <Button text="Home" size="xl" iconname="home" />
            </ActiveLink>
            <ActiveLink to="/products">
              <Button text="Products" size="xl" iconname="products" />
            </ActiveLink>
            <ActiveLink to="/messages">
              <Button text="Messages" size="xl" iconname="messages" />
            </ActiveLink>
            <ActiveLink to="/about">
              <Button text="About" size="xl" iconname="about" />
            </ActiveLink>

            <LanguageSwitcher />
            <ActiveLink to="/login">
              <Login size="md" />
            </ActiveLink>
            <Notification size="md" />
            <Cart size="md" />
          </div>

          {/* 📱 Mobile Right: search + cart */}
          <div className="flex items-center gap-2 pr-1 lg:hidden">
            <button className="text-xl p-1 cursor-pointer">
              <BiSearchAlt />
            </button>
            <Cart size="lg" />
          </div>
        </div>
      </nav>

      {/* 🧱 Spacer under fixed navbar */}
      <div className="h-[64px] md:h-[80px]"></div>

      {/* 🔲 Overlay (locks background, closes on tap) */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[59] transition-opacity duration-300"
          onClick={() => setMenuOpen(false)}
          onTouchMove={(e) => e.preventDefault()} // iOS guard
        />
      )}

      {/* 📱 Mobile Sidebar Drawer */}
      <aside
        className={`fixed top-0 left-0 h-dvh w-72 sm:w-80 bg-white/95 backdrop-blur-md z-[60] shadow-2xl rounded-r-xl transform transition-transform duration-300 ease-in-out
        ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
        role="dialog"
        aria-modal="true"
      >
        {/* Drawer layout: header + scrollable content + sticky footer */}
        <div className="flex h-full flex-col">
          {/* ❌ Close Button */}
          <div className="flex justify-end p-4">
            <button
              onClick={() => setMenuOpen(false)}
              className="text-gray-600 hover:text-red-500 transition-all duration-200"
            >
              <AiOutlineCloseSquare className="text-3xl" />
            </button>
          </div>

          {/* 📋 Scrollable Content */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-4 pb-6">
            <div className="flex flex-col gap-4">
              <ActiveLink to="/">
                <Button text="Home" size="s" iconname="home" />
              </ActiveLink>
              <ActiveLink to="/products">
                <Button text="Products" size="s" iconname="products" />
              </ActiveLink>
              <ActiveLink to="/messages">
                <Button text="Messages" size="s" iconname="messages" />
              </ActiveLink>
              <ActiveLink to="/about">
                <Button text="About" size="s" iconname="about" />
              </ActiveLink>
            </div>
          </div>

          {/* 🛠️ Sticky Bottom Utilities */}
          <div
            className="border-t border-gray-200 bg-white/95 px-4 pt-3 pb-4"
            style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 12px)" }}
          >
            <div className="flex flex-col gap-3">
              <ActiveLink to="/login" onClick={() => setMenuOpen(false)}>
                <Login size="md" />
              </ActiveLink>
              <LanguageSwitcher />
              <Notification size="md" />
              <Cart size="md" />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
