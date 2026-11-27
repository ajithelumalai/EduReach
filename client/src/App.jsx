import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Navbar from "./components/Navbar";
import FloatingChatButton from "./components/FloatingChatButton";
// Add a WithNavbar wrapper component (inside App.tsx, above the App function)
const WithNavbar = ({ children }) => (_jsxs(_Fragment, { children: [_jsx(Navbar, {}), children] }));
export default function App() {
    return (_jsx(BrowserRouter, { children: _jsxs(AuthProvider, { children: [_jsx(Toaster, { position: "top-center" }), _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(WithNavbar, { children: _jsx(HomePage, {}) }) }), _jsx(Route, { path: "/login", element: _jsx(LoginPage, {}) }), _jsx(Route, { path: "/signup", element: _jsx(SignupPage, {}) })] }), _jsx(FloatingChatButton, {})] }) }));
}
