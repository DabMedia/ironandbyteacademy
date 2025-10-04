import React from "react";
import { motion } from "framer-motion";
import { FaFilePdf, FaNetworkWired, FaListAlt, FaQuestionCircle } from "react-icons/fa";

const FreeGuides = () => {
    const guides = [
        {
            id: 1,
            title: "OSI Layer Quick Reference",
            description: "A simple reference sheet for the 7 OSI layers, great for quick revision.",
            icon: <FaNetworkWired className="text-green-600 text-3xl" />,
            link: "#",
        },
        {
            id: 2,
            title: "Subnetting Worksheet (PDF)",
            description: "Hands-on worksheet with subnetting problems and solutions.",
            icon: <FaFilePdf className="text-green-600 text-3xl" />,
            link: "#",
        },
        {
            id: 3,
            title: "Red Team Checklist",
            description: "Essential checklist for penetration testing and red team exercises.",
            icon: <FaListAlt className="text-green-600 text-3xl" />,
            link: "#",
        },
        {
            id: 4,
            title: "Interview Questions for SOC Roles",
            description: "A collection of common questions asked in SOC analyst interviews.",
            icon: <FaQuestionCircle className="text-green-600 text-3xl" />,
            link: "#",
        },
    ];

    return (
        <section className="bg-gradient-to-b from-green-50 to-green-100 py-20 px-6 md:px-12 lg:px-20">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">
                        Free Tools & Guides
                    </h2>
                    <p className="text-lg md:text-xl text-green-700">
                        Download cheat sheets, worksheets, and interview prep guides — all for free.
                    </p>
                </motion.div>

                {/* Guides Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
                    {guides.map((guide, index) => (
                        <motion.div
                            key={guide.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition cursor-pointer flex flex-col items-start gap-4"
                        >
                            {guide.icon}
                            <h3 className="text-xl font-bold text-green-900">{guide.title}</h3>
                            <p className="text-green-700">{guide.description}</p>
                            <a
                                href={guide.link}
                                className="mt-auto inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-800 transition"
                            >
                                📥 Download
                            </a>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center mt-16">
                    <a
                        href="#"
                        className="inline-block bg-green-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-700 transition"
                    >
                        Download Free Resources
                    </a>
                </div>
            </div>
        </section>
    );
};

export default FreeGuides;
