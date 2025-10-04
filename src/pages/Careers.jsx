import React from "react";
import { motion } from "framer-motion";
import { FaChalkboardTeacher, FaUserGraduate, FaChartLine } from "react-icons/fa";

const Careers = () => {
    return (
        <section className="relative py-20 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-green-100 to-green-50">
            <div className="max-w-7xl mx-auto space-y-16">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
                        Join Our Team
                    </h1>
                    <p className="text-lg md:text-xl text-green-700">
                        Be part of India’s next generation of cybersecurity leaders.
                    </p>
                </motion.div>

                {/* Job Openings */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {/* Cybersecurity Trainers */}
                    <div className="bg-green-800 text-white rounded-2xl p-8 flex flex-col items-center shadow-lg hover:scale-105 transition-transform">
                        <FaChalkboardTeacher className="text-4xl mb-4" />
                        <h3 className="text-2xl font-bold mb-2 text-center">Cybersecurity Trainers</h3>
                        <p className="text-center text-green-200">OSCP preferred. Teach and mentor future cybersecurity professionals.</p>
                    </div>

                    {/* Teaching Assistants */}
                    <div className="bg-green-800 text-white rounded-2xl p-8 flex flex-col items-center shadow-lg hover:scale-105 transition-transform">
                        <FaUserGraduate className="text-4xl mb-4" />
                        <h3 className="text-2xl font-bold mb-2 text-center">Teaching Assistants</h3>
                        <p className="text-center text-green-200">Assist trainers and help students excel in hands-on labs.</p>
                    </div>

                    {/* Admissions & Outreach */}
                    <div className="bg-green-800 text-white rounded-2xl p-8 flex flex-col items-center shadow-lg hover:scale-105 transition-transform">
                        <FaChartLine className="text-4xl mb-4" />
                        <h3 className="text-2xl font-bold mb-2 text-center">Admissions & Outreach</h3>
                        <p className="text-center text-green-200">Manage student engagement, admissions, and promotional activities.</p>
                    </div>
                </motion.div>

                {/* Action Button for Openings */}
                <div className="text-center">
                    <a
                        href="/careers/openings"
                        className="inline-block mt-6 bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-semibold transition"
                    >
                        View Openings
                    </a>
                </div>

                {/* Student Internships */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="bg-green-900 bg-opacity-80 rounded-2xl p-12 text-center text-white shadow-xl"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Student Internships</h2>
                    <p className="text-lg md:text-xl mb-6">
                        Work on real research problems, digital forensics, or red team simulations.
                    </p>
                    <a
                        href="/careers/internships"
                        className="inline-block bg-green-300 hover:bg-green-400 text-green-900 px-8 py-3 rounded-lg font-semibold transition"
                    >
                        Apply as Intern
                    </a>
                </motion.div>

            </div>
        </section>
    );
};

export default Careers;
