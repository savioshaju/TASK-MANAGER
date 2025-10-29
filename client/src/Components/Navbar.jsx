import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/slice/userSlice";

const MenuIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="w-8 h-8"
  >
    <path
      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="w-8 h-8"
  >
    <path
      d="M6 18 18 6M6 6l12 12"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const user = useSelector((state) => state.user);

  const [active, setActive] = useState(location.pathname);
  const [open, setOpen] = useState(false);
  const [notification, setNotification] = useState({ message: "", type: "" });

  useEffect(() => {
    setActive(location.pathname);
    setOpen(false);
  }, [location.pathname]);

  const showNotification = (msg, type) => {
    setNotification({ message: "" });
    setTimeout(() => setNotification({ message: msg, type }), 10);
  };

  const handleLogout = () => {
    dispatch(logout());
    showNotification("Logged Out successfully!", "success");
  };

  const getClass = (path) =>
    path === active
      ? "text-blue-700 font-bold ring ring-blue-700 rounded-2xl p-2"
      : "text-red-400 hover:text-blue-600";

  return (
    <header className="fixed top-0 left-0 flex sm:flex-col w-full h-20 bg-white shadow-md z-40">


      <div className="h-full flex items-center px-4">
        <img
          src="https://png.pngtree.com/png-vector/20210917/ourmid/pngtree-letter-n-logo-png-design-vector-png-image_3928452.jpg"
          alt="Logo"
          className="w-20 h-20"
        />
      </div>


      <div className="flex-1 flex items-center justify-end px-4">

        <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
          <button
            onClick={() => setOpen(!open)}
            type="button"
            className="p-2 text-blue-700 text-xl hover:bg-white/5 hover:text-blue-400"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        <nav
          className={`${open
            ? "absolute top-20 left-0 w-full flex flex-col gap-4 px-6 py-4 bg-white shadow-md border-t sm:hidden"
            : "hidden sm:hidden"
            }`}
        >
          <Link to="/" className={getClass("/")}>
            Home
          </Link>
          <Link to="/about" className={getClass("/about")}>
            About
          </Link>

          {user.isAdmin && (
            <Link to="/admin" className={getClass("/admin")}>
              Admin
            </Link>
          )}

          {user.isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="text-red-500 px-4 py-2 ring ring-red-500 rounded-2xl hover:bg-red-600 hover:text-white"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="text-blue-500 px-4 py-2 ring ring-blue-500 rounded-2xl hover:bg-blue-600 hover:text-white"
            >
              Login
            </Link>
          )}
        </nav>
        <nav className="hidden absolute sm:flex gap-8 items-center top-6 z-50">
          <Link to="/" className={getClass("/")}>
            Home
          </Link>
          <Link to="/about" className={getClass("/about")}>
            About
          </Link>

          {user.isAdmin && (
            <Link to="/admin" className={getClass("/admin")}>
              Admin
            </Link>
          )}

          {user.isLoggedIn ? (
            <>
              <Link to="/profile" className={getClass("/profile")}>
                My Profile
              </Link>
              <button
                onClick={handleLogout}
                className="text-red-500 px-4 py-2 ring ring-red-500 rounded-2xl hover:bg-red-600 hover:text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="text-blue-500 px-4 py-2 ring ring-blue-500 rounded-2xl hover:bg-blue-600 hover:text-white"
            >
              Login
            </Link>
          )}
        </nav>

      </div>
    </header>
  );
}
