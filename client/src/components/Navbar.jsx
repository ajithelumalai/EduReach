import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, GraduationCap, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { navLinks } from "../data/content";
export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const handleLogout = () => {
        logout();
        navigate("/");
        setMenuOpen(false);
    };
    return (_jsxs("nav", { className: "sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm", children: [_jsxs("div", { className: "max-w-7xl mx-auto px-4 flex items-center justify-between h-16", children: [_jsxs(Link, { to: "/", className: "flex items-center gap-2", children: [_jsx(GraduationCap, { className: "w-8 h-8 text-maroon" }), _jsx("span", { className: "font-heading text-xl font-bold text-maroon", children: "EduReach" })] }), _jsx("div", { className: "hidden md:flex items-center gap-6", children: navLinks.map((link) => (_jsx("a", { href: link.href, className: "text-gray-700 hover:text-maroon transition-colors duration-200 text-sm font-medium", children: link.label }, link.label))) }), _jsx("div", { className: "hidden md:flex items-center gap-3", children: user ? (_jsxs("div", { className: "flex items-center gap-4", children: [_jsxs("span", { className: "text-sm text-gray-600", children: ["Hi, ", user.name.split(" ")[0]] }), _jsxs("button", { onClick: handleLogout, className: "flex items-center gap-1 text-sm bg-maroon/10 text-maroon px-3 py-1.5 rounded-lg hover:bg-maroon hover:text-white transition-colors duration-200", children: [_jsx(LogOut, { className: "w-4 h-4" }), " Logout"] })] })) : (_jsxs(_Fragment, { children: [_jsx(Link, { to: "/login", className: "text-sm text-maroon font-medium hover:text-maroon-dark transition-colors duration-200", children: "Login" }), _jsx(Link, { to: "/signup", className: "text-sm bg-maroon text-white px-4 py-2 rounded-lg hover:bg-maroon-dark transition-colors duration-200", children: "Sign Up" })] })) }), _jsx("button", { onClick: () => setMenuOpen(!menuOpen), className: "md:hidden text-gray-700", children: menuOpen ? _jsx(X, { className: "w-6 h-6" }) : _jsx(Menu, { className: "w-6 h-6" }) })] }), menuOpen && (_jsxs("div", { className: "md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3", children: [navLinks.map((link) => (_jsx("a", { href: link.href, onClick: () => setMenuOpen(false), className: "block text-gray-700 hover:text-maroon transition-colors duration-200", children: link.label }, link.label))), _jsx("div", { className: "pt-3 border-t border-gray-100", children: user ? (_jsxs("button", { onClick: handleLogout, className: "flex items-center gap-2 text-maroon font-medium", children: [_jsx(LogOut, { className: "w-4 h-4" }), " Logout"] })) : (_jsxs("div", { className: "flex gap-3", children: [_jsx(Link, { to: "/login", onClick: () => setMenuOpen(false), className: "text-maroon font-medium", children: "Login" }), _jsx(Link, { to: "/signup", onClick: () => setMenuOpen(false), className: "bg-maroon text-white px-4 py-2 rounded-lg text-sm", children: "Sign Up" })] })) })] }))] }));
}
