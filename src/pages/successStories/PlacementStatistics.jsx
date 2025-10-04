import React from "react";
import { motion } from "framer-motion";
import { FaUserShield, FaChartLine, FaTrophy, FaBriefcase } from "react-icons/fa";

const PlacementStatistics = () => {
  const stats = [
    {
      id: 1,
      icon: <FaChartLine className="text-green-500 text-4xl" />,
      title: "91% Placement",
      subtitle: "In First Cohort",
    },
    {
      id: 2,
      icon: <FaUserShield className="text-green-500 text-4xl" />,
      title: "₹15.2 LPA",
      subtitle: "Average Package",
    },
    {
      id: 3,
      icon: <FaTrophy className="text-green-500 text-4xl" />,
      title: "₹24 LPA",
      subtitle: "Highest Package",
    },
    {
      id: 4,
      icon: <FaBriefcase className="text-green-500 text-4xl" />,
      title: "Roles Offered",
      subtitle: "SOC Analyst, Red Teamer, Infosec Associate",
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
            Placement Statistics
          </h2>
          <p className="text-lg md:text-xl text-green-700">
            Proven outcomes from our first Offensive Security Launchpad cohort.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition flex flex-col items-center text-center"
            >
              {stat.icon}
              <h3 className="mt-4 text-2xl font-bold text-green-900">
                {stat.title}
              </h3>
              <p className="text-green-700 mt-2">{stat.subtitle}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlacementStatistics;
