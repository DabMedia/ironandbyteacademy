import React from "react";
import { motion } from "framer-motion";
import { FaRupeeSign, FaGraduationCap } from "react-icons/fa";
import { MdPayment } from "react-icons/md";

const scholarships = [
  {
    type: "Merit Scholarship",
    amount: "₹15,000",
    criteria: "Aptitude Test + Interview score ≥ 85%",
  },
  {
    type: "Women in Cybersecurity",
    amount: "₹20,000",
    criteria: "Female applicants with strong motivation",
  },
  {
    type: "Defense Family Grant",
    amount: "₹25,000",
    criteria: "For children of ex-/serving military personnel",
  },
  {
    type: "Startup Founder Grant",
    amount: "₹10,000",
    criteria: "Founders of registered startups",
  },
];

const FeeStructure = () => {
  return (
    <section className="bg-gradient-to-b from-green-50 to-white py-16 px-6 md:px-12 lg:px-20">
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
            Fee Structure & Scholarships
          </h2>
          <p className="text-green-700 mt-3 max-w-2xl mx-auto">
            We aim to make world-class cybersecurity education accessible and affordable.
          </p>
        </motion.div>

        {/* Fees Section */}
        <motion.div
          className="grid md:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-white shadow-lg rounded-2xl p-6 border-l-4 border-green-600 space-y-4">
            <div className="flex items-center gap-3">
              <FaRupeeSign className="text-green-600 text-3xl" />
              <h3 className="text-xl font-semibold text-green-900">
                Program Fees (OSL – Offensive Security Launchpad)
              </h3>
            </div>
            <ul className="text-green-700 space-y-2">
              <li>🧾 Full Fee: <span className="font-semibold">₹1,35,000 (incl. GST)</span></li>
              <li>🎯 Early Bird Discount: <span className="font-semibold">₹1,20,000</span> (valid till [insert date])</li>
              <li>
                <MdPayment className="inline text-green-600 mr-2" />
                EMI Plans: Starting from <span className="font-semibold">₹6,500/month</span> (up to 18 months)
              </li>
            </ul>
          </div>

          {/* Scholarships Section */}
          <div className="bg-white shadow-lg rounded-2xl p-6 border-l-4 border-green-600 space-y-4">
            <div className="flex items-center gap-3">
              <FaGraduationCap className="text-green-600 text-3xl" />
              <h3 className="text-xl font-semibold text-green-900">
                Scholarships Available
              </h3>
            </div>
            <p className="text-green-700">
              We offer need-based and merit-based scholarships to reduce the financial barrier:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border border-green-200 text-green-800 text-sm md:text-base">
                <thead className="bg-green-100">
                  <tr>
                    <th className="p-3 border">Scholarship Type</th>
                    <th className="p-3 border">Amount</th>
                    <th className="p-3 border">Criteria</th>
                  </tr>
                </thead>
                <tbody>
                  {scholarships.map((s, i) => (
                    <tr key={i} className="hover:bg-green-50 transition">
                      <td className="p-3 border font-medium">{s.type}</td>
                      <td className="p-3 border">{s.amount}</td>
                      <td className="p-3 border">{s.criteria}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-green-600 mt-2">
              * Scholarships are limited per batch and require supporting documentation.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeeStructure;
