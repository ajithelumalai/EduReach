import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import SignupPopup from "../components/SignupPopup";
import CallPopup from "../components/CallPopup";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import AchievementsSection from "../components/AchievementsSection";
import CoursesSection from "../components/CoursesSection";
import QuotesSection from "../components/QuotesSection";
import MentorsSection from "../components/MentorsSection";
import StudentLifeSection from "../components/StudentLifeSection";
import EventsGallery from "../components/EventsGallery";
import CounselorCTA from "../components/CounselorCTA";
import HiringStatsSection from "../components/HiringStatsSection";
import Footer from "../components/Footer";
export default function HomePage() {
    const { user } = useAuth();
    const [showSignupPopup, setShowSignupPopup] = useState(false);
    const [showCallPopup, setShowCallPopup] = useState(false);
    // Scroll trigger — show signup popup when visitor reaches Mentors section
    const handleReachMentors = () => {
        if (!user && !sessionStorage.getItem("popupShown")) {
            setShowSignupPopup(true);
            sessionStorage.setItem("popupShown", "true");
        }
    };
    return (_jsxs("div", { children: [_jsx(HeroSection, {}), _jsx(AboutSection, {}), _jsx(AchievementsSection, {}), _jsx(CoursesSection, {}), _jsx(QuotesSection, {}), _jsx(MentorsSection, { onReachMentors: handleReachMentors }), user ? (_jsxs(_Fragment, { children: [_jsx(StudentLifeSection, {}), _jsx(EventsGallery, {}), _jsx(CounselorCTA, { onOpenCall: () => setShowCallPopup(true) }), _jsx(HiringStatsSection, {}), _jsx(Footer, {})] })) : (_jsxs("section", { className: "py-0 bg-cream text-center", children: [_jsx("h2", { className: "text-3xl font-bold mb-4", children: "Want to See More?" }), _jsx("p", { className: "text-gray-500 mb-8", children: "Sign up to explore campus life, events, placement statistics, and talk to our AI counselor." }), _jsx("button", { onClick: () => setShowSignupPopup(true), className: "bg-maroon text-white px-8 py-3 rounded-lg font-semibold", children: "Sign Up to Unlock" }), _jsx(Footer, {})] })), _jsx(SignupPopup, { show: showSignupPopup, onClose: () => setShowSignupPopup(false) }), _jsx(CallPopup, { open: showCallPopup, onClose: () => setShowCallPopup(false) })] }));
}
