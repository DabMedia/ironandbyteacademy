import React from "react";
import { motion } from "framer-motion";
import { FaBriefcase, FaChartLine, FaAward, FaUniversity } from "react-icons/fa";

const CareerOutcomes = () => {
  const roles = [
    { role: "Security Analyst (L1/L2)", package: "₹6–10 LPA" },
    { role: "Web Application Pentester", package: "₹12–16 LPA" },
    { role: "Red Team Associate", package: "₹15–20 LPA" },
    { role: "SOC Analyst + Threat Hunter", package: "₹8–14 LPA" },
    { role: "Bug Bounty Researcher (Freelance)", package: "Variable Income Potential" },
  ];

  const sectors = [
    { id: 1, title: "Fintech Companies", desc: "Payment platforms, neo-banks and financial infra security." },
    { id: 2, title: "Cybersecurity Startups", desc: "Product security, threat research and tooling." },
    { id: 3, title: "Government & Defense Tech Vendors", desc: "Secure systems, hardened deployments and critical infrastructure." },
    { id: 4, title: "Freelance & Bug Bounty", desc: "Independent research, vulnerability disclosures and contractor roles." },
  ];

  return (
    <section className="bg-gradient-to-b from-green-50 to-green-100 py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-green-900">Career Outcomes</h2>
          <p className="mt-3 text-green-700 max-w-2xl mx-auto">
            The program is built for direct employment outcomes. Practical labs, soft-skills coaching and real scenario training prepare graduates for industry roles right away.
          </p>
        </motion.div>

        {/* Roles & Packages: table-like card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="p-6 border-b">
            <div className="flex items-center gap-3">
              <FaChartLine className="text-green-600 text-2xl" />
              <h3 className="text-xl font-semibold text-green-900">Expected Starting Packages</h3>
            </div>
            <p className="text-green-700 mt-2 text-sm">
              Typical starting packages observed for graduates depending on role and experience.
            </p>
          </div>

          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full table-auto">
                <thead>
                  <tr className="text-left text-sm text-green-600">
                    <th className="py-3 pl-2">Role</th>
                    <th className="py-3 pl-2">Starting Packages</th>
                  </tr>
                </thead>
                <tbody>
                  {roles.map((r, i) => (
                    <tr
                      key={r.role}
                      className={i % 2 === 0 ? "bg-green-50" : ""}
                    >
                      <td className="py-4 pl-2">
                        <div className="flex items-center gap-3">
                          <FaBriefcase className="text-green-500" />
                          <span className="font-medium text-green-900">{r.role}</span>
                        </div>
                      </td>
                      <td className="py-4 pl-2">
                        <span className="text-green-800 font-semibold">{r.package}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Where graduates work */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {sectors.map((s, idx) => (
            <div
              key={s.id}
              className="bg-white rounded-2xl p-6 shadow hover:shadow-xl transition flex gap-4 items-start"
            >
              <div className="w-12 h-12 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                <FaUniversity />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-green-900">{s.title}</h4>
                <p className="text-green-700 mt-1 text-sm">{s.desc}</p>
              </div>
            </div>
          ))}

          {/* Highlight box */}
          <div className="bg-green-200 rounded-2xl p-6 shadow-lg flex flex-col justify-center">
            <h4 className="text-lg font-bold text-green-900 flex items-center gap-2">
              <FaAward className="text-green-800" /> Proven Outcomes
            </h4>
            <p className="text-green-800 mt-3">
              Past students have joined fintech firms, cybersecurity startups, government defense vendors, and
              built successful freelance / bug bounty careers. Our placement support and industry partnerships help
              translate training into immediate career opportunities.
            </p>
          </div>
        </motion.div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="/programs/osl/career"
            className="inline-block bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded-full font-semibold transition"
          >
            View Career Outcomes & Alumni Stories
          </a>
        </div>
      </div>
    </section>
  );
};

export default CareerOutcomes;
