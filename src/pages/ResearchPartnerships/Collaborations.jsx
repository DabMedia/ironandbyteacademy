import React from "react";
import { motion } from "framer-motion";
import { FaUniversity, FaChalkboardTeacher, FaProjectDiagram } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

const Collaborations = () => {
    return (
        <section className="bg-gradient-to-b from-green-50 to-green-100 py-20 px-6 md:px-12 lg:px-20">
            <div className="max-w-6xl mx-auto space-y-12">

                {/* Header */}
                <motion.div
                    className="text-center"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-green-900">
                        Collaborations with Colleges & Institutions
                    </h2>
                    <p className="text-green-700 mt-3 max-w-2xl mx-auto">
                        Iron & Byte Academy actively partners with colleges, universities, and vocational programs to integrate cybersecurity education into curricula.
                    </p>
                </motion.div>

                {/* Partners */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
                        <FaUniversity className="text-green-500 text-4xl mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-green-900 mb-2">Colleges & Universities</h3>
                        <p className="text-green-700">Engineering and polytechnic colleges, deemed universities, and BCA/BSc/MCA programs.</p>
                    </div>
                    <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
                        <FaChalkboardTeacher className="text-green-500 text-4xl mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-green-900 mb-2">Faculty & Bootcamps</h3>
                        <p className="text-green-700">3-day to 6-week Cybersecurity Bootcamps and Faculty Development Programs (FDPs).</p>
                    </div>
                    <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
                        <FaProjectDiagram className="text-green-500 text-4xl mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-green-900 mb-2">Events & Research</h3>
                        <p className="text-green-700">Annual CyberWarrior Challenge, joint research in digital forensics, AI in security, and threat modeling.</p>
                    </div>
                </motion.div>

                {/* Contact */}
                <motion.div
                    className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-green-600 text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                >
                    <h3 className="text-2xl font-bold text-green-900 mb-2">Interested in Collaboration?</h3>
                    <p className="text-green-700">
                        If you are an institute interested in integrating cybersecurity into your curriculum, reach out to us:
                        <span className="block flex items-center justify-center text-green-500 font-semibold mt-2 gap-2">
                            <FiMail className="text-xl" /> partners@ironandbyte.com
                        </span>
                    </p>
                </motion.div>

            </div>
        </section>
    );
};

export default Collaborations;
