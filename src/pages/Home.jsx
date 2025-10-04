import React from "react";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <div className="w-full">

      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center bg-gradient-to-b from-[#111] to-green-400 px-6 md:px-12">
        {/* Overlay for better text contrast */}
       

        <div className="relative z-10 text-center max-w-4xl space-y-6">
          <motion.h1
            className="text-4xl md:text-6xl font-bold text-[#fff] leading-tight"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Launch Your Cybersecurity Career <br /> with Iron & Byte Academy
          </motion.h1>

          <motion.p
            className="text-lg md:text-2xl text-black-800"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            India’s first immersive Offensive Security Launchpad (OSL) program, designed to create elite cybersecurity professionals—no prior experience required.
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-4 mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            <a
              href="/enroll"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition transform hover:scale-105"
            >
              Enroll Now
            </a>
            <a
              href="/brochure.pdf"
              className="bg-transparent border border-white hover:bg-green-600 hover:text-white text-white px-6 py-3 rounded-lg font-semibold transition transform hover:scale-105"
            >
              Download Brochure
            </a>
          </motion.div>
        </div>
      </section>


      {/* About Section */}
      <section className="py-16 px-6 md:px-12 bg-[#0f0a1f] text-white text-center space-y-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          About Us
        </motion.h2>
        <motion.p
          className="max-w-3xl mx-auto text-gray-300 text-lg md:text-xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          We’re on a mission to produce 1,500 cybersecurity professionals by 2026 to protect India’s digital frontiers.
          As a subsidiary of Iron & Byte, our training reflects the rigor and reality of the defense sector.
        </motion.p>
      </section>

      {/* Program Highlights */}
      <section className="py-16 px-6 md:px-12 bg-[#1a103d] text-white text-center space-y-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Program Highlights
        </motion.h2>
        <motion.div
          className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <div className="bg-[#0f0a1f] p-6 rounded-lg shadow-md space-y-3">
            <p>💻 6-Month Intensive Training</p>
          </div>
          <div className="bg-[#0f0a1f] p-6 rounded-lg shadow-md space-y-3">
            <p>🛡️ Certifications: OSCP+, BurpSuite Practitioner</p>
          </div>
          <div className="bg-[#0f0a1f] p-6 rounded-lg shadow-md space-y-3">
            <p>🔍 Real-world Labs & Offensive Simulations</p>
          </div>
          <div className="bg-[#0f0a1f] p-6 rounded-lg shadow-md space-y-3">
            <p>💼 Paid Internship (3 Months)</p>
          </div>
          <div className="bg-[#0f0a1f] p-6 rounded-lg shadow-md space-y-3">
            <p>📈 ₹15 LPA Average Placement Package</p>
          </div>
        </motion.div>
        <motion.a
          href="/programs"
          className="inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold mt-6 transition transform hover:scale-105"
        >
          Explore Program
        </motion.a>
      </section>

      {/* Upcoming Batches */}
      <section className="py-16 px-6 md:px-12 bg-[#0f0a1f] text-white text-center space-y-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Upcoming Batches
        </motion.h2>
        <motion.div
          className="flex flex-col md:flex-row justify-center items-center gap-6 mt-8 text-lg md:text-xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <span>🚀 August 15</span>
          <span>🚀 August 30</span>
        </motion.div>
        <p className="text-gray-300 mt-4">Limited to 50 students per batch.</p>
        <motion.a
          href="/apply"
          className="inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold mt-4 transition transform hover:scale-105"
        >
          Apply Now
        </motion.a>
      </section>

      {/* Success Stories */}
      <section className="py-16 px-6 md:px-12 bg-[#1a103d] text-white text-center space-y-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Success Stories
        </motion.h2>
        <motion.p
          className="text-gray-300 max-w-2xl mx-auto text-lg md:text-xl mt-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          “From beginner to SOC analyst in 6 months.” — Rohan, 2024 Cohort
        </motion.p>
        <motion.a
          href="/success-stories"
          className="inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold mt-4 transition transform hover:scale-105"
        >
          View All Testimonials
        </motion.a>
      </section>

      {/* Partners & Collaborations */}
      <section className="py-16 px-6 md:px-12 bg-[#0f0a1f] text-white text-center space-y-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Partners & Collaborations
        </motion.h2>
        <p className="text-gray-300 mt-4">DRDO, Private Colleges, Startups, Research Orgs</p>
        <p className="text-gray-400 italic mt-2">“India’s cyber readiness begins in the classroom.”</p>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-6 md:px-12 bg-green-500 text-white text-center space-y-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Cybersecurity is India's battlefield. Are you ready to lead?
        </motion.h2>
        <motion.div
          className="flex flex-wrap justify-center gap-4 mt-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <a
            href="/enroll"
            className="bg-white text-green-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Enroll Today
          </a>
          <a
            href="/admissions"
            className="bg-transparent border border-white hover:bg-white hover:text-green-500 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Talk to Admissions
          </a>
        </motion.div>
      </section>

    </div>
  );
};

export default Home;
