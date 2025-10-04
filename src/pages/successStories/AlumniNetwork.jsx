import React from "react";
import { motion } from "framer-motion";
import { FaBuilding, FaLock, FaShieldAlt, FaUniversity, FaUsers } from "react-icons/fa";

const AlumniNetwork = () => {
  const alumniSectors = [
    {
      id: 1,
      icon: <FaBuilding className="text-green-500 text-4xl" />,
      title: "Big 4 Consulting",
      description: "Our graduates work with global consulting giants on penetration testing, SOC operations, and compliance projects.",
    },
    {
      id: 2,
      icon: <FaShieldAlt className="text-green-500 text-4xl" />,
      title: "Defense Startups",
      description: "From cyber ranges to AI-powered intrusion detection, our alumni contribute to next-gen defense technologies.",
    },
    {
      id: 3,
      icon: <FaUniversity className="text-green-500 text-4xl" />,
      title: "Research Labs",
      description: "Placed in top cybersecurity research centers, students innovate in OSINT, malware analysis, and zero-day discovery.",
    },
    {
      id: 4,
      icon: <FaLock className="text-green-500 text-4xl" />,
      title: "Fintech Security",
      description: "Protecting payment platforms, banking infrastructure, and DeFi projects with advanced red teaming skills.",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-green-50 to-green-100 py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">
            Alumni Network
          </h2>
          <p className="text-lg md:text-xl text-green-700 max-w-3xl mx-auto">
            Iron & Byte Academy alumni are shaping the future of cybersecurity across industries.  
            With hands-on skills and real-world experience, they’re now securing national defense systems, global enterprises, and emerging tech startups.  
          </p>
        </motion.div>

        {/* Sectors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {alumniSectors.map((sector, index) => (
            <motion.div
              key={sector.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition flex flex-col items-center text-center"
            >
              {sector.icon}
              <h3 className="mt-4 text-2xl font-bold text-green-900">
                {sector.title}
              </h3>
              <p className="text-green-700 mt-3 text-sm md:text-base">
                {sector.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Closing CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="bg-green-200 rounded-2xl p-10 shadow-lg inline-block">
            <FaUsers className="text-green-900 text-5xl mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-green-900 mb-2">
              Be Part of the Network
            </h3>
            <p className="text-green-800 max-w-xl mx-auto mb-4">
              Join a growing community of cybersecurity professionals who support, mentor, and uplift each other throughout their careers.
            </p>
            <a
              href="/enroll"
              className="inline-block bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Join Iron & Byte Academy
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AlumniNetwork;
