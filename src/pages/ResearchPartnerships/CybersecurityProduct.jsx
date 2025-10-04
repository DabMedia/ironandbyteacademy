import React from "react";
import { FiMail, FiPhone, FiUsers, FiCpu } from "react-icons/fi";
import { motion } from "framer-motion";

const CybersecurityProduct = () => {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-green-50 to-green-100">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">
            Cybersecurity Product Development
          </h2>
          <p className="text-lg md:text-xl text-green-700">
            Iron & Byte Academy contributes to cutting-edge product development across multiple cybersecurity domains.
          </p>
        </motion.div>

        {/* Product Areas */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="flex items-start gap-4">
            <FiCpu className="text-green-500 text-3xl mt-1" />
            <ul className="list-disc list-inside text-green-800 space-y-2">
              <li>Threat Simulation Platforms</li>
              <li>Automated Reconnaissance Tools</li>
              <li>Custom Payload Generators for Red Teams</li>
              <li>Training environments for OSINT and AppSec</li>
              <li>CTF (Capture The Flag) platforms for defense orgs</li>
            </ul>
          </div>

          <div className="flex items-start gap-4">
            <FiUsers className="text-green-500 text-3xl mt-1" />
            <ul className="list-disc list-inside text-green-800 space-y-2">
              <li>Students may join R&D team post-training</li>
              <li>Proof-of-concept development</li>
              <li>Exploit tool testing</li>
              <li>Threat emulation framework building</li>
            </ul>
          </div>
        </motion.div>

        {/* Partnering Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-green-200 bg-opacity-20 p-8 rounded-2xl text-green-900 space-y-6"
        >
          <h3 className="text-2xl font-bold">🤝 Interested in Partnering With Us?</h3>
          <p>
            We’re always open to:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>Colleges seeking cybersecurity curriculum integration</li>
            <li>Govt. bodies looking for skilled ethical hackers</li>
            <li>Startups needing real pentesters for product security</li>
            <li>NGOs or schools promoting cyber awareness</li>
          </ul>

          <div className="space-y-2 mt-4">
            <div className="flex items-center gap-2">
              <FiMail className="text-green-500 text-xl" />
              <span className="font-semibold">info@ironandbyte.online</span>
            </div>
            <div className="flex items-center gap-2">
              <FiPhone className="text-green-500 text-xl" />
              <span className="font-semibold">+91- 8249130282</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CybersecurityProduct;
