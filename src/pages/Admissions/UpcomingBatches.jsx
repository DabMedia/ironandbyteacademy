import React from "react";
import { motion } from "framer-motion";
import { FaCalendarAlt } from "react-icons/fa";

const batches = [
  { start: "15th October 2025", deadline: "10th Oct", seats: "12 seats left" },
  { start: "30th October 2025", deadline: "25th Oct", seats: "28 seats left" },
  { start: "15th November 2025", deadline: "10th Nov", seats: "Open" },
  { start: "30th November 2025", deadline: "25th Nov", seats: "Open" },
];

const UpcomingBatches = () => {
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
            Upcoming Batches
          </h2>
          <p className="text-green-700 mt-3 max-w-2xl mx-auto">
            We conduct two batches per month with limited seats (50 only).
          </p>
        </motion.div>

        {/* Batch Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="overflow-x-auto">
            <table className="w-full border border-green-200 text-green-800 text-sm md:text-base rounded-lg overflow-hidden">
              <thead className="bg-green-100">
                <tr>
                  <th className="p-3 border">Batch Start Date</th>
                  <th className="p-3 border">Application Deadline</th>
                  <th className="p-3 border">Seats Remaining</th>
                </tr>
              </thead>
              <tbody>
                {batches.map((batch, i) => (
                  <tr key={i} className="hover:bg-green-50 transition">
                    <td className="p-3 border flex items-center gap-2">
                      <FaCalendarAlt className="text-green-600" /> {batch.start}
                    </td>
                    <td className="p-3 border">{batch.deadline}</td>
                    <td className="p-3 border">{batch.seats}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Mode of Delivery */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white shadow-lg rounded-2xl p-6 space-y-4 border-l-4 border-green-600"
        >
          <h3 className="text-2xl font-semibold text-green-900">💼 Mode of Delivery:</h3>
          <ul className="text-green-700 space-y-2 list-disc list-inside">
            <li>Live Online (with recording access)</li>
            <li>Lab Portal Access 24x7</li>
            <li>Mentorship hours every weekend</li>
          </ul>
          <p className="text-sm text-green-600">
            Note: We do not accept walk-in enrollments. All applicants must complete the selection process.
          </p>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-green-900 font-semibold text-xl md:text-2xl">
            “Cybersecurity isn’t just a career — it’s a national duty. Ready to join the mission?”
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            <a
              href="/apply"
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition transform hover:scale-105"
            >
              Apply Now
            </a>
            <a
              href="/brochure.pdf"
              className="bg-transparent border border-green-500 hover:bg-green-500 hover:text-white text-green-400 px-6 py-3 rounded-lg font-semibold transition transform hover:scale-105"
            >
              Download Brochure
            </a>
            <a
              href="/contact"
              className="bg-green-100 hover:bg-green-200 text-green-900 px-6 py-3 rounded-lg font-semibold transition transform hover:scale-105"
            >
              Talk to Admissions Advisor
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default UpcomingBatches;
