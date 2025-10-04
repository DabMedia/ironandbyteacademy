import React from "react";
import { motion } from "framer-motion";
import {
    FaSearch,
    FaBolt,
    FaGlobe,
    FaLock,
    FaCode,
    FaShieldAlt,
    FaNetworkWired,
} from "react-icons/fa";

const ToolsCovered = () => {
    const categories = [
        {
            id: "recon",
            title: "Recon & Scanning",
            icon: <FaSearch className="text-green-600 text-2xl" />,
            tools: ["Nmap", "Netdiscover", "Shodan", "Recon-ng"],
        },
        {
            id: "exploitation",
            title: "Exploitation",
            icon: <FaBolt className="text-green-600 text-2xl" />,
            tools: ["Metasploit", "SQLMap", "ExploitDB", "Searchsploit"],
        },
        {
            id: "web",
            title: "Web Pentesting",
            icon: <FaGlobe className="text-green-600 text-2xl" />,
            tools: ["Burp Suite Pro", "ZAP Proxy", "Nikto", "Dirb"],
        },
        {
            id: "privilege",
            title: "Privilege Escalation",
            icon: <FaLock className="text-green-600 text-2xl" />,
            tools: ["LinEnum", "WinPEAS", "GTFOBins"],
        },
        {
            id: "scripting",
            title: "Scripting & Automation",
            icon: <FaCode className="text-green-600 text-2xl" />,
            tools: ["Bash", "Python", "PowerShell"],
        },
        {
            id: "redteam",
            title: "Red Teaming",
            icon: <FaShieldAlt className="text-green-600 text-2xl" />,
            tools: ["Covenant", "Cobalt Strike (demo)", "Empire"],
        },
        {
            id: "others",
            title: "Other Essential Tools",
            icon: <FaNetworkWired className="text-green-600 text-2xl" />,
            tools: ["Wireshark", "John the Ripper", "Hydra", "Hashcat"],
        },
    ];

    return (
        <section className="bg-gradient-to-b from-green-50 to-green-100 py-16 px-6 md:px-12 lg:px-20">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="text-center mb-10"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-green-900">
                        Tools Covered
                    </h2>
                    <p className="text-green-700 mt-3 max-w-2xl mx-auto">
                        Students get deeply trained in over 30 industry tools across reconnaissance,
                        exploitation, web application testing, privilege escalation, scripting, and red teaming.
                        Labs are pre-built with vulnerable VMs and real-time scenarios to practice these tools end-to-end.
                    </p>
                </motion.div>

                {/* Categories Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={cat.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: idx * 0.08 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-lg bg-green-50 flex items-center justify-center">
                                    {cat.icon}
                                </div>
                                <h3 className="text-lg font-semibold text-green-900">{cat.title}</h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {cat.tools.map((tool) => (
                                    <span
                                        key={tool}
                                        className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full"
                                    >
                                        {tool}
                                    </span>
                                ))}
                            </div>

                            {/* optional short note per category */}
                            <p className="text-sm text-green-600 mt-4">
                                {cat.id === "redteam"
                                    ? "Includes full adversary simulation tools and tradecraft demos (Cobalt Strike demo only)."
                                    : cat.id === "exploitation"
                                        ? "Focus on both manual exploitation and automation frameworks."
                                        : ""}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Lab Environments Note */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="mt-12 bg-green-200/60 rounded-2xl p-6 md:p-8 text-green-900"
                >
                    <h4 className="text-lg font-semibold mb-3">Lab Environments</h4>
                    <p className="text-green-800">
                        Our labs are pre-built with vulnerable VMs, challenge sets, and real-time attack scenarios. Students
                        practice tool workflows end-to-end — from discovery and exploitation to post-exploitation and reporting.
                        Every lab includes guided walkthroughs, CTF-style tasks, and capstone simulations that mirror corporate
                        security incidents.
                    </p>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-white rounded-lg p-4 shadow">
                            <h5 className="font-semibold text-green-900">Vulnerable VMs</h5>
                            <p className="text-sm text-green-700 mt-1">
                                Purpose-built machines to practice privilege escalation, persistence, and lateral movement.
                            </p>
                        </div>
                        <div className="bg-white rounded-lg p-4 shadow">
                            <h5 className="font-semibold text-green-900">Real-time Scenarios</h5>
                            <p className="text-sm text-green-700 mt-1">
                                Corporate attack simulation exercises that test detection, response, and remediation skills.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* CTA */}
                <div className="mt-8 text-center">
                    <a
                        href="/programs/osl/overview"
                        className="inline-block bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-lg font-semibold transition"
                    >
                        Explore the Full Curriculum
                    </a>
                </div>
            </div>
        </section>
    );
};

export default ToolsCovered;
