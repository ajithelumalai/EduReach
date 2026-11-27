import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, Mail, Lock, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import { loginUser } from "../services/auth.service";
import { useAuth } from "../context/AuthContext";
import { images } from "../data/content";
export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            toast.error("Please fill in all fields");
            return;
        }
        setLoading(true);
        try {
            // loginUser now returns { token, user } directly
            const data = await loginUser({ email, password });
            login(data.token);
            toast.success("Welcome back!");
            navigate("/");
        }
        catch (err) {
            toast.error(err.response?.data?.message || "Login failed");
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsxs("div", { className: "min-h-screen flex", children: [_jsxs("div", { className: "hidden lg:block lg:w-1/2 relative", children: [_jsx("img", { src: images.students, alt: "Students", className: "w-full h-full object-cover" }), _jsx("div", { className: "absolute inset-0 bg-maroon/60 flex items-center justify-center", children: _jsxs("div", { className: "text-center text-white p-8", children: [_jsx(GraduationCap, { className: "w-16 h-16 mx-auto mb-4" }), _jsx("h2", { className: "font-heading text-4xl font-bold mb-2", children: "EduReach" }), _jsx("p", { className: "text-white/80", children: "Your Gateway to Smarter Education" })] }) })] }), _jsx("div", { className: "w-full lg:w-1/2 flex items-center justify-center p-8 bg-cream", children: _jsxs("div", { className: "w-full max-w-md", children: [_jsxs(Link, { to: "/", className: "flex items-center gap-1 text-gray-500 hover:text-maroon transition-colors duration-200 mb-8", children: [_jsx(ArrowLeft, { className: "w-4 h-4" }), _jsx("span", { className: "text-sm", children: "Back to Home" })] }), _jsx("h1", { className: "font-heading text-3xl font-bold text-gray-900 mb-2", children: "Welcome Back" }), _jsx("p", { className: "text-gray-500 mb-8", children: "Sign in to your EduReach account" }), _jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Email" }), _jsxs("div", { className: "relative", children: [_jsx(Mail, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" }), _jsx("input", { type: "email", value: email, onChange: (e) => setEmail(e.target.value), placeholder: "you@example.com", className: "w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-maroon focus:ring-1 focus:ring-maroon transition-colors duration-200" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-1", children: "Password" }), _jsxs("div", { className: "relative", children: [_jsx(Lock, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" }), _jsx("input", { type: "password", value: password, onChange: (e) => setPassword(e.target.value), placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", className: "w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-maroon focus:ring-1 focus:ring-maroon transition-colors duration-200" })] })] }), _jsx("button", { type: "submit", disabled: loading, className: "w-full bg-maroon text-white py-3 rounded-lg font-semibold hover:bg-maroon-dark disabled:opacity-50 transition-colors duration-200", children: loading ? "Signing in..." : "Sign In" })] }), _jsxs("p", { className: "text-center text-sm text-gray-500 mt-6", children: ["Don't have an account?", " ", _jsx(Link, { to: "/signup", className: "text-maroon font-medium hover:underline", children: "Sign Up" })] })] }) })] }));
}
