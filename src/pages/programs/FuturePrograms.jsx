import React from "react";
import { motion } from "framer-motion";
import { FaFlagCheckered, FaFileDownload, FaUserTie } from "react-icons/fa";

const FuturePrograms = () => {
  const programs = [
    {
      name: "Red Team Pro",
      focus: "Full-stack red teaming, physical security, OPSEC",
    },
    {
      name: "Reverse Engineering & Malware Analysis",
      focus: "PE file structure, malware unpacking, static/dynamic analysis",
    },
    {
      name: "Digital Forensics & Incident Response (DFIR)",
      focus: "Live system forensics, memory analysis, chain of custody",
    },
    {
      name: "Threat Intelligence",
      focus: "OSINT, threat attribution, dark web analysis",
    },
  ];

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
            Future Programs (Coming Soon)
          </h2>
          <p className="text-green-700 mt-3 max-w-2xl mx-auto">
            We are actively developing new modules for 2025 and beyond. Join the
            waitlist to be notified when new programs launch.
          </p>
        </motion.div>

        {/* Programs Table */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-green-200 text-green-900 text-left">
                <th className="py-4 px-6 font-semibold">Program Name</th>
                <th className="py-4 px-6 font-semibold">Focus Area</th>
              </tr>
            </thead>
            <tbody>
              {programs.map((program, index) => (
                <tr
                  key={program.name}
                  className={`${
                    index % 2 === 0 ? "bg-green-50" : "bg-white"
                  } text-green-800`}
                >
                  <td className="py-4 px-6 font-medium">{program.name}</td>
                  <td className="py-4 px-6">{program.focus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-green-900">
            Ready to become India’s next cyber warrior?
          </h3>
          <p className="text-green-700 max-w-2xl mx-auto">
            Join the OSL program and transform your passion into a
            high-paying career.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/apply"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2"
            >
              <FaFlagCheckered /> Apply Now
            </a>
            <a
              href="/brochure.pdf"
              className="bg-white border border-green-600 text-green-700 hover:bg-green-50 px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2"
            >
              <FaFileDownload /> Download Program Brochure
            </a>
            <a
              href="/contact"
              className="bg-green-100 border border-green-600 text-green-800 hover:bg-green-200 px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2"
            >
              <FaUserTie /> Talk to Admissions Advisor
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FuturePrograms;
