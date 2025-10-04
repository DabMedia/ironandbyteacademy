import React from "react";
import { motion } from "framer-motion";
import { FaCheckCircle, FaShieldAlt, FaGlobe } from "react-icons/fa";

const Certifications = () => {
  const certs = [
    {
      icon: <FaShieldAlt className="text-green-600 text-3xl" />,
      title: "OSCP+ (Iron & Byte Certified Practitioner)",
      description:
        "A rigorous, exam-based certification built on OSCP-like labs and practical scenarios. Students must pass a real-world, timed attack simulation to earn this.",
    },
    {
      icon: <FaGlobe className="text-green-600 text-3xl" />,
      title: "Burp Suite Certified Web Pentester",
      description:
        "Includes full hands-on lab access to Burp Suite Professional + examination on OWASP attacks and exploitation chaining.",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-green-50 to-green-100 py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">
            Certifications Included
          </h2>
          <p className="text-lg md:text-xl text-green-700 max-w-3xl mx-auto">
            All certifications are practical, proctored, and skills-tested — no MCQs, no fluff.
          </p>
        </motion.div>

        {/* Certifications List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {certs.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition"
            >
              <div className="flex items-center gap-3 mb-4">
                <FaCheckCircle className="text-green-500 text-2xl" />
                <h3 className="text-xl font-bold text-green-900">{cert.title}</h3>
              </div>
              <div className="flex items-start gap-3">
                {cert.icon}
                <p className="text-green-700 leading-relaxed">{cert.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
