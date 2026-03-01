import React from "react";
import { Link } from "react-router-dom";
import { Feather, House, PlusSquare, User } from "lucide-react";
import LogoutModel from "./LogoutModel";

const NavItem = ({ to, icon: Icon, label }) => {
  return (
    <Link
      to={to}
      className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
    >
      <Icon size={18} />
      <span className="hidden sm:block">{label}</span>
    </Link>
  );
};

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-100">
            <Feather size={22} />
          </div>
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">Blog App</h1>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <NavItem to="/" icon={House} label="Home" />
          <NavItem to="/add-post" icon={PlusSquare} label="Add Post" />
          <NavItem to="/profile" icon={User} label="Profile" />
          <LogoutModel />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
