import React from "react";
import { motion } from "framer-motion";
import { FaUserGraduate, FaBriefcase, FaLaptopCode, FaCheckCircle } from "react-icons/fa";

const Eligibility = () => {
  return (
    <section className="bg-gradient-to-b from-green-50 to-green-100 py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-green-900">
            Eligibility
          </h2>
          <p className="text-green-700 mt-3 max-w-2xl mx-auto">
            We welcome applicants from all educational and professional backgrounds.
          </p>
        </motion.div>

        {/* Applicant Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <FaUserGraduate className="text-green-600 text-3xl" />,
              title: "Students",
              desc: "Final year or recent graduates from any stream.",
            },
            {
              icon: <FaBriefcase className="text-green-600 text-3xl" />,
              title: "Working Professionals",
              desc: "Looking to switch into cybersecurity roles.",
            },
            {
              icon: <FaLaptopCode className="text-green-600 text-3xl" />,
              title: "Self-taught Coders",
              desc: "Ethical hacking enthusiasts & IT learners.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-xl shadow-lg p-6 text-center space-y-3 hover:shadow-2xl transition"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              {item.icon}
              <h3 className="text-xl font-semibold text-green-800">
                {item.title}
              </h3>
              <p className="text-green-700">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Basic Requirements */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-green-900">Basic Requirements</h3>
          <ul className="space-y-3">
            {[
              "Age: 18–35 years",
              "Language: Proficiency in English or Hindi (course supports both)",
              "Laptop with minimum 8GB RAM & stable internet",
              "Must clear our Basic Aptitude & Logical Thinking Test (online)",
              "Note: Coding knowledge is not required — we teach from scratch",
            ].map((req, i) => (
              <li key={i} className="flex items-start gap-3 text-green-800">
                <FaCheckCircle className="text-green-600 mt-1" /> {req}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Eligibility;
