import React from "react";
import { motion } from "framer-motion";
import { FaLaptopCode, FaShieldAlt, FaNetworkWired, FaBug, FaLock, FaFlag } from "react-icons/fa";

const ProgramOverview = () => {
  const phases = [
    {
      icon: <FaLaptopCode className="text-green-600 text-3xl" />,
      phase: "Week 1–4",
      title: "Foundation",
      focus: "OS Concepts, Linux, Networking, TCP/IP, Cyber Laws, Virtual Labs Setup",
    },
    {
      icon: <FaNetworkWired className="text-green-600 text-3xl" />,
      phase: "Week 5–8",
      title: "Recon & Enumeration",
      focus: "Footprinting, Nmap, DNS, WHOIS, Shodan, OSINT",
    },
    {
      icon: <FaBug className="text-green-600 text-3xl" />,
      phase: "Week 9–12",
      title: "Exploitation Techniques",
      focus: "Vulnerability scanning, Buffer Overflows, Exploit Development",
    },
    {
      icon: <FaShieldAlt className="text-green-600 text-3xl" />,
      phase: "Week 13–16",
      title: "Web Application Hacking",
      focus: "OWASP Top 10, SQLi, XSS, LFI/RFI, SSRF, Burp Suite Labs",
    },
    {
      icon: <FaLock className="text-green-600 text-3xl" />,
      phase: "Week 17–20",
      title: "Advanced Red Teaming",
      focus: "Post Exploitation, Persistence, Lateral Movement, AV Bypass",
    },
    {
      icon: <FaFlag className="text-green-600 text-3xl" />,
      phase: "Week 21–24",
      title: "Real-World Simulations",
      focus: "CTF Labs, Corporate Security Scenarios, Capstone Projects",
    },
  ];

  return (
    <section className="bg-white py-20 px-6 md:px-12 lg:px-20">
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
            Program Overview (Weeks 1–24)
          </h2>
          <p className="text-lg md:text-xl text-green-700 max-w-3xl mx-auto">
            The OSL program follows a structured, progressive training model that blends red team techniques, network security, 
            and application exploitation into one coherent journey.
          </p>
        </motion.div>

        {/* Phases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {phases.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-green-50 rounded-2xl shadow-md p-6 hover:shadow-xl transition flex flex-col"
            >
              <div className="flex items-center gap-3 mb-4">
                {item.icon}
                <h3 className="text-xl font-bold text-green-900">{item.phase}</h3>
              </div>
              <h4 className="text-lg font-semibold text-green-800 mb-2">{item.title}</h4>
              <p className="text-green-700 text-sm leading-relaxed">{item.focus}</p>
            </motion.div>
          ))}
        </div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          viewport={{ once: true }}
          className="mt-16 bg-green-100 rounded-xl p-8 text-center shadow-lg"
        >
          <p className="text-green-900 font-semibold text-lg">
            Each module is designed by professionals working in real-world defense & private offensive security environments.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramOverview;
