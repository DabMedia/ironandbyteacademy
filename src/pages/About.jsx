import React from "react";
import { motion } from "framer-motion";

const AboutUs = () => {
  return (
    <section className="bg-white text-black py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-5xl mx-auto space-y-16">

        {/* Who We Are */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-green-500 mb-4">
            Who We Are
          </h2>
          <p className="text-lg md:text-xl leading-relaxed">
            Iron and Byte Academy is a pioneering institution focused on
            cybersecurity education, research, and skill development. As a
            subsidiary of Iron and Byte, we bridge the gap between academia and
            industry by collaborating with colleges, universities, and defense
            institutions.
          </p>
        </motion.div>

        {/* Our Mission */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-green-500 mb-4">
            Our Mission
          </h2>
          <p className="text-lg md:text-xl leading-relaxed">
            To train the next generation of ethical hackers, cyber defenders, and
            offensive security engineers who will lead India’s digital security landscape.
          </p>
        </motion.div>

        {/* Our Vision */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-green-500 mb-4">
            Our Vision
          </h2>
          <p className="text-lg md:text-xl leading-relaxed">
            Build a secure India by making world-class cybersecurity education accessible and practical.
          </p>
        </motion.div>

        {/* Why Choose Us */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-green-500 mb-4">
            Why Iron & Byte Academy?
          </h2>
          <ul className="list-disc list-inside space-y-3 text-lg md:text-xl">
            <li>Backed by a cybersecurity company working with defense and private sector</li>
            <li>Real offensive security tools and tactics—not just theory</li>
            <li>Trainers with real-world experience in red teaming, OSINT, and digital forensics</li>
            <li>Strong placement and internship network</li>
          </ul>
        </motion.div>

        {/* Leadership */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-green-500 mb-4">
            Leadership
          </h2>
          <p className="text-lg md:text-xl leading-relaxed">
            We’re led by seasoned professionals from Iron & Byte with a combined
            20+ years of cybersecurity and infosec experience.
          </p>
        </motion.div>

        {/* What Sets Us Apart */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-green-500 mb-4">
            What Sets Us Apart
          </h2>
          <ul className="list-disc list-inside space-y-3 text-lg md:text-xl">
            <li>Industry-driven curriculum designed by practicing cybersecurity professionals</li>
            <li>Hands-on training with real-world cyber attack and defense scenarios</li>
            <li>Access to research, innovation, and mentorship from experts in digital warfare</li>
            <li>Open to anyone with basic computer knowledge – no prior experience required</li>
          </ul>
        </motion.div>

      </div>
    </section>
  );
};

export default AboutUs;
