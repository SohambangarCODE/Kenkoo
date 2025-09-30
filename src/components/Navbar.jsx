import React from "react";
import { NavLink, Link } from "react-router-dom";

function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 relative group ${
      isActive
        ? "bg-indigo-600 text-white shadow-md transform scale-105"
        : "text-gray-700 hover:bg-gray-100 hover:text-gray-900 hover:scale-105"
    }`;

  // CSS for the underline animation that will come from cursor direction
  const navItemStyle = {
    position: "relative",
    overflow: "hidden",
  };

  // This will be used to track mouse position for the underline animation
  const handleMouseEnter = (e) => {
    const el = e.currentTarget;
    const underline = el.querySelector(".nav-underline");
    if (underline) {
      // Get cursor position relative to the element
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const width = rect.width;

      // Determine if cursor is coming from left or right
      const fromLeft = x < width / 2;

      // Set the starting position of the underline
      underline.style.left = fromLeft ? "-100%" : "100%";
      underline.style.right = "auto";

      // Trigger animation
      setTimeout(() => {
        underline.style.left = "0";
      }, 10);
    }
  };

  return (
    <nav className="flex items-center justify-between px-4 py-4 border-b border-gray-200 sticky top-0 bg-white z-10 shadow-sm">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center">
          <img
            src="/Kenkoologo.jpg"
            alt="Kenkoo logo"
            className="w-12 h-12 object-cover rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
          />
        </div>
        <div className="font-bold text-2xl text-gray-900">Kenkoo</div>
      </div>
      <div className="flex gap-2 items-center">
        <NavLink
          to="/"
          className={linkClass}
          end
          style={navItemStyle}
          onMouseEnter={handleMouseEnter}
        >
          Home
          <div className="nav-underline absolute bottom-0 left-0 h-0.5 w-full bg-black-600 transform transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
        </NavLink>
        <NavLink
          to="/consultancy"
          className={linkClass}
          style={navItemStyle}
          onMouseEnter={handleMouseEnter}
        >
          Consultancy
          <div className="nav-underline absolute bottom-0 left-0 h-0.5 w-full bg-black-600 transform transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
        </NavLink>
        <NavLink
          to="/scanner"
          className={linkClass}
          style={navItemStyle}
          onMouseEnter={handleMouseEnter}
        >
          Scanner
          <div className="nav-underline absolute bottom-0 left-0 h-0.5 w-full bg-black-600 transform transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
        </NavLink>
        <NavLink
          to="/dicom"
          className={linkClass}
          style={navItemStyle}
          onMouseEnter={handleMouseEnter}
        >
          DICOM
          <div className="nav-underline absolute bottom-0 left-0 h-0.5 w-full bg-black-600 transform transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
        </NavLink>
        <NavLink
          to="/about"
          className={linkClass}
          style={navItemStyle}
          onMouseEnter={handleMouseEnter}
        >
          About Us
          <div className="nav-underline absolute bottom-0 left-0 h-0.5 w-full bg-black-600 transform transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
        </NavLink>
        <NavLink
          to="/contact"
          className={linkClass}
          style={navItemStyle}
          onMouseEnter={handleMouseEnter}
        >
          Contact Us
          <div className="nav-underline absolute bottom-0 left-0 h-0.5 w-full bg-black-600 transform transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
        </NavLink>
        {/* <Link
          to="/signin"
          className="px-3 py-2 rounded-md text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 transition-all duration-300 hover:scale-105 shadow-md"
        >
          Sign In
        </Link>
        <Link
          to="/login"
          className="px-3 py-2 rounded-md text-sm font-medium text-white bg-cyan-500 hover:bg-cyan-600 transition-all duration-300 hover:scale-105 shadow-md"
        >
          Log In
        </Link> */}
      </div>
    </nav>
  );
}

export default Navbar;
