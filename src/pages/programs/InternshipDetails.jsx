import React from "react";
import { motion } from "framer-motion";
import {
  FaBug,
  FaShieldAlt,
  FaFileAlt,
  FaExclamationTriangle,
  FaRupeeSign,
} from "react-icons/fa";

const InternshipDetails = () => {
  const highlights = [
    {
      icon: <FaBug className="text-green-600 text-2xl" />,
      title: "Live Pentesting Projects",
      desc: "Hands-on experience under the guidance of senior Red Team mentors on real penetration testing projects.",
    },
    {
      icon: <FaShieldAlt className="text-green-600 text-2xl" />,
      title: "Defense Sector Simulations",
      desc: "Work on hardened, defense-grade environments to simulate real cyber warfare challenges.",
    },
    {
      icon: <FaFileAlt className="text-green-600 text-2xl" />,
      title: "Report Writing & Documentation",
      desc: "Learn how to create industry-standard pentest reports and professional deliverables.",
    },
    {
      icon: <FaExclamationTriangle className="text-green-600 text-2xl" />,
      title: "Incident Simulation Days",
      desc: "Engage in crisis-based simulations mimicking real-world cyber incidents and defense strategies.",
    },
    {
      icon: <FaRupeeSign className="text-green-600 text-2xl" />,
      title: "Stipend",
      desc: "Performance-based stipend ranging from ₹8,000–₹15,000/month during the internship.",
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
            Internship Details
          </h2>
          <p className="text-lg md:text-xl text-green-700 max-w-3xl mx-auto">
            Every OSL graduate earns the opportunity to intern for 3 months at{" "}
            <span className="font-semibold text-green-900">
              Iron & Byte Labs
            </span>{" "}
            or one of our partner organizations. This internship ensures direct
            exposure to real-world cyber defense and offense scenarios.
          </p>
        </motion.div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow p-6 text-center"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-green-900 mb-2">
                {item.title}
              </h3>
              <p className="text-green-700">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InternshipDetails;
