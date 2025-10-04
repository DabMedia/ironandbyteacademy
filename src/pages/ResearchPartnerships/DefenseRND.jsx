import React from "react";
import { motion } from "framer-motion";
import { FaShieldAlt, FaMicroscope, FaUsers } from "react-icons/fa";

const DefenseRND = () => {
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
            R&D with Defense Sector
          </h2>
          <p className="text-green-700 mt-3 max-w-2xl mx-auto">
            Iron & Byte Academy collaborates with defense and government organizations to provide students with real-world cyber research exposure.
          </p>
        </motion.div>

        {/* Partners */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
        >
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
            <FaShieldAlt className="text-green-500 text-4xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-green-900 mb-2">Indian Defense Contractors</h3>
            <p className="text-green-700">Collaboration on security projects and research initiatives.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
            <FaMicroscope className="text-green-500 text-4xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-green-900 mb-2">DRDO-Aligned Labs</h3>
            <p className="text-green-700">Joint cybersecurity research and ethical hacking simulations.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
            <FaUsers className="text-green-500 text-4xl mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-green-900 mb-2">Law Enforcement Cyber Units</h3>
            <p className="text-green-700">Training, scenario design, and threat intelligence analysis.</p>
          </div>
        </motion.div>

        {/* Activities */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-white p-8 rounded-2xl shadow-lg space-y-4 border-l-4 border-green-600"
        >
          <h3 className="text-2xl font-bold text-green-900">Our Work Includes:</h3>
          <ul className="list-disc list-inside text-green-700 space-y-2">
            <li>Red Team Simulations for government networks</li>
            <li>Threat intelligence mapping for critical infrastructure</li>
            <li>Digital battlefield scenario design</li>
            <li>Training modules for defense personnel</li>
            <li>Student participation in select simulation projects and internships</li>
          </ul>
        </motion.div>

      </div>
    </section>
  );
};

export default DefenseRND;
