import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const dropdownRef = useRef(null);

    const toggleDropdown = (menu) => {
        setActiveDropdown(activeDropdown === menu ? null : menu);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setActiveDropdown(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <header className="bg-[#007d77] shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-10 flex justify-between items-center py-3 font-body">
                {/* Logo */}
                <Link to="/" className="text-xl font-bold text-green-400">
                    <img
                        src="/images/academylogo.png"
                        alt="Academy Logo"
                        className="h-15 w-auto"
                    />
                </Link>


                <nav
                    ref={dropdownRef}
                    className="hidden text-white lg:flex space-x-8 items-center">
                    <Link to="/about" className="hover:text-green-400">About Us</Link>

                    {/* Programs */}
                    <div className="relative">
                        <button
                            onClick={() => toggleDropdown("programs")}
                            className="flex items-center hover:text-green-400"
                        >
                            Programs <ChevronDown size={16} className="ml-1" />
                        </button>
                        <AnimatePresence>
                            {activeDropdown === "programs" && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute bg-[#007d77] mt-2 rounded-lg shadow-lg py-2 w-72"
                                >
                                    <div className="px-4 py-2 font-semibold text-green-400">
                                        Offensive Security Launchpad (OSL)
                                    </div>
                                    <Link to="/programs/osl/overview" onClick={() => setActiveDropdown(null)} className="block px-6 py-2 hover:bg-green-500">
                                        Program Overview
                                    </Link>
                                    <Link to="/programs/osl/certifications" onClick={() => setActiveDropdown(null)} className="block px-6 py-2 hover:bg-green-500">
                                        Certifications Included
                                    </Link>
                                    <Link to="/programs/osl/tools" onClick={() => setActiveDropdown(null)} className="block px-6 py-2 hover:bg-green-500">
                                        Tools Covered
                                    </Link>
                                    <Link to="/programs/osl/internship" onClick={() => setActiveDropdown(null)} className="block px-6 py-2 hover:bg-green-500">
                                        Internship Details
                                    </Link>
                                    <Link to="/programs/osl/career" onClick={() => setActiveDropdown(null)} className="block px-6 py-2 hover:bg-green-500">
                                        Career Outcomes
                                    </Link>
                                    <div className="px-4 py-2 font-semibold text-green-400">Future Programs</div>
                                    <Link to="/programs/future" onClick={() => setActiveDropdown(null)} className="block px-6 py-2 hover:bg-green-500">
                                        Coming Soon
                                    </Link>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Admissions */}
                    <div className="relative">
                        <button
                            onClick={() => toggleDropdown("admissions")}
                            className="flex items-center hover:text-green-400"
                        >
                            Admissions <ChevronDown size={16} className="ml-1" />
                        </button>
                        <AnimatePresence>
                            {activeDropdown === "admissions" && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute bg-[#007d77] mt-2 rounded-lg shadow-lg py-2 w-64"
                                >
                                    <Link to="/admissions/eligibility" onClick={() => setActiveDropdown(null)} className="block px-4 py-2 hover:bg-green-500">
                                        Eligibility
                                    </Link>
                                    <Link to="/admissions/apply" onClick={() => setActiveDropdown(null)} className="block px-4 py-2 hover:bg-green-500">
                                        How to Apply
                                    </Link>
                                    <Link to="/admissions/fees" onClick={() => setActiveDropdown(null)} className="block px-4 py-2 hover:bg-green-500">
                                        Fee Structure & Scholarships
                                    </Link>
                                    <Link to="/admissions/batches" onClick={() => setActiveDropdown(null)} className="block px-4 py-2 hover:bg-green-500">
                                        Upcoming Batches
                                    </Link>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                    {/* Research & Partnerships */}
                    <div>
                        <button
                            className="flex items-center hover:text-green-400"
                            onClick={() => toggleDropdown("research")}
                        >
                            Research & Partnerships <ChevronDown size={16} />
                        </button>
                        <AnimatePresence>
                            {activeDropdown === "research" && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute bg-[#007d77] mt-2 rounded-lg shadow-lg py-2 w-64"
                                >
                                    <Link
                                        to="/research/defense-rd"
                                        onClick={() => setActiveDropdown(null)}
                                        className="block px-4 py-2 hover:bg-green-500"
                                    >
                                        R&D with Defense Sector
                                    </Link>
                                    <Link
                                        to="/research/collaborations"
                                        onClick={() => setActiveDropdown(null)}
                                        className="block px-4 py-2 hover:bg-green-500"
                                    >
                                        Collaborations with Colleges & Institutions
                                    </Link>
                                    <Link
                                        to="/research/product-development"
                                        onClick={() => setActiveDropdown(null)}
                                        className="block px-4 py-2 hover:bg-green-500"
                                    >
                                        Cybersecurity Product Development
                                    </Link>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Success Stories */}
                    <div>
                        <button
                            className="flex items-center hover:text-green-400"
                            onClick={() => toggleDropdown("successStories")}
                        >
                            Success Stories <ChevronDown size={16} />
                        </button>
                        <AnimatePresence>
                            {activeDropdown === "successStories" && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute bg-[#007d77] mt-2 rounded-lg shadow-lg py-2 w-64"
                                >
                                    <Link
                                        to="/success-stories/student-testimonials"
                                        onClick={() => setActiveDropdown(null)}
                                        className="block px-4 py-2 hover:bg-green-500"
                                    >
                                        Student Testimonials
                                    </Link>
                                    <Link
                                        to="/success-stories/placement-statistics"
                                        onClick={() => setActiveDropdown(null)}
                                        className="block px-4 py-2 hover:bg-green-500"
                                    >
                                        Placement Statistics
                                    </Link>
                                    <Link
                                        to="/success-stories/alumni-network"
                                        onClick={() => setActiveDropdown(null)}
                                        className="block px-4 py-2 hover:bg-green-500"
                                    >
                                        Alumni Network
                                    </Link>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Resources */}
                    <div>
                        <button
                            className="flex items-center hover:text-green-400"
                            onClick={() => toggleDropdown("resources")}
                        >
                            Resources <ChevronDown size={16} />
                        </button>
                        <AnimatePresence>
                            {activeDropdown === "resources" && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute bg-[#007d77] mt-2 rounded-lg shadow-lg py-2 w-64"
                                >
                                    <Link
                                        to="/resources/blog"
                                        onClick={() => setActiveDropdown(null)}
                                        className="block px-4 py-2 hover:bg-green-500"
                                    >
                                        Blog / Knowledge Hub
                                    </Link>
                                    <Link
                                        to="/resources/free-guides"
                                        onClick={() => setActiveDropdown(null)}
                                        className="block px-4 py-2 hover:bg-green-500"
                                    >
                                        Free Guides (Subnetting cheat sheet, OSI quick reference, etc.)
                                    </Link>
                                    <Link
                                        to="/resources/events-webinars"
                                        onClick={() => setActiveDropdown(null)}
                                        className="block px-4 py-2 hover:bg-green-500"
                                    >
                                        Events & Webinars
                                    </Link>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <Link to="/careers" className="hover:text-green-400">Careers</Link>
                    <Link to="/contact" className="hover:text-green-400">Contact Us</Link>

                    {/* Login Button */}
                    <Link
                        to="/login"
                        className="ml-6 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
                    >
                        Login
                    </Link>
                </nav>

                {/* Mobile Menu Toggle (lg and below) */}
                <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="lg:hidden bg-[#007d77] text-[#fff] px-4 py-4 space-y-2 max-h-screen overflow-y-auto pointer-events-auto"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Programs Dropdown */}
                        <div>
                            <button
                                className="w-full text-left flex justify-between items-center hover:text-green-400 py-2"
                                onClick={() =>
                                    setActiveDropdown(activeDropdown === "programs" ? null : "programs")
                                }
                            >
                                Programs <ChevronDown size={16} />
                            </button>
                            <AnimatePresence>
                                {activeDropdown === "programs" && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="pl-4 space-y-1 overflow-hidden pointer-events-auto"
                                    >
                                        <div className="py-1 font-semibold text-green-400">
                                            Offensive Security Launchpad (OSL)
                                        </div>
                                        <Link
                                            to="/programs/osl/overview"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Program Overview
                                        </Link>
                                        <Link
                                            to="/programs/osl/certifications"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Certifications Included
                                        </Link>
                                        <Link
                                            to="/programs/osl/tools"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Tools Covered
                                        </Link>
                                        <Link
                                            to="/programs/osl/internship"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Internship Details
                                        </Link>
                                        <Link
                                            to="/programs/osl/career"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Career Outcomes
                                        </Link>
                                        <div className="py-1 font-semibold text-green-400">Future Programs</div>
                                        <Link
                                            to="/programs/future"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Coming Soon
                                        </Link>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Admissions Dropdown */}
                        <div>
                            <button
                                className="w-full text-left flex justify-between items-center hover:text-green-400 py-2"
                                onClick={() =>
                                    setActiveDropdown(activeDropdown === "admissions" ? null : "admissions")
                                }
                            >
                                Admissions <ChevronDown size={16} />
                            </button>
                            <AnimatePresence>
                                {activeDropdown === "admissions" && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="pl-4 space-y-1 overflow-hidden pointer-events-auto"
                                    >
                                        <Link
                                            to="/admissions/eligibility"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Eligibility
                                        </Link>
                                        <Link
                                            to="/admissions/apply"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            How to Apply
                                        </Link>
                                        <Link
                                            to="/admissions/fees"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Fee Structure & Scholarships
                                        </Link>
                                        <Link
                                            to="/admissions/batches"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Upcoming Batches
                                        </Link>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        
                        {/* Research & Partnerships */}
                        <div>
                            <button
                                className="w-full text-left flex justify-between items-center hover:text-green-400 py-2"
                                onClick={() =>
                                    setActiveDropdown(activeDropdown === "research" ? null : "research")
                                }
                            >
                                Research & Partnerships <ChevronDown size={16} />
                            </button>
                            <AnimatePresence>
                                {activeDropdown === "research" && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="pl-4 space-y-1 overflow-hidden pointer-events-auto"
                                    >
                                        <Link
                                            to="/research/defense-rd"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            R&D with Defense Sector
                                        </Link>
                                        <Link
                                            to="/research/collaborations"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Collaborations with Colleges & Institutions
                                        </Link>
                                        <Link
                                            to="/research/product-development"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Cybersecurity Product Development
                                        </Link>
    
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Success Stories */}
                        <div>
                            <button
                                className="w-full text-left flex justify-between items-center hover:text-green-400 py-2"
                                onClick={() =>
                                    setActiveDropdown(activeDropdown === "successStories" ? null : "successStories")
                                }
                            >
                                Success Stories  <ChevronDown size={16} />
                            </button>
                            <AnimatePresence>
                                {activeDropdown === "successStories" && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="pl-4 space-y-1 overflow-hidden pointer-events-auto"
                                    >
                                        <Link
                                            to="/success-stories/student-testimonials"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Student Testimonials
                                        </Link>
                                        <Link
                                            to="/success-stories/placement-statistics"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Placement Statistics
                                        </Link>
                                        <Link
                                            to="/success-stories/alumni-network"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Alumni Network
                                        </Link>
    
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Resources */}
                        <div>
                            <button
                                className="w-full text-left flex justify-between items-center hover:text-green-400 py-2"
                                onClick={() =>
                                    setActiveDropdown(activeDropdown === "resources" ? null : "resources")
                                }
                            >
                                Resources  <ChevronDown size={16} />
                            </button>
                            <AnimatePresence>
                                {activeDropdown === "resources" && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="pl-4 space-y-1 overflow-hidden pointer-events-auto"
                                    >
                                        <Link
                                            to="/resources/blog"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Blog / Knowledge Hub
                                        </Link>
                                        <Link
                                            to="/resources/free-guides"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Free Guides (Subnetting cheat sheet, OSI quick reference, etc.)
                                        </Link>
                                        <Link
                                            to="/resources/events-webinars"
                                            onClick={() => setIsOpen(false)}
                                            className="block py-1 hover:bg-green-500 px-2 rounded"
                                        >
                                            Events & Webinars
                                        </Link>
    
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Other Links */}
                        {["/careers" ,"/about" ,"/contact"].map(
                            (link, i) => (
                                <Link
                                    key={i}
                                    to={link}
                                    onClick={() => setIsOpen(false)}
                                    className="block py-2 hover:text-green-400"
                                >
                                    {link
                                        .split("/")[1]
                                        .replace("-", " ")
                                        .replace(/\b\w/g, (c) => c.toUpperCase())}
                                </Link>
                            )
                        )}

                        {/* Mobile Login */}
                        <Link
                            to="/login"
                            onClick={() => setIsOpen(false)}
                            className="block bg-green-500 text-center text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
                        >
                            Login
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>


        </header>
    );
};

export default Header;
