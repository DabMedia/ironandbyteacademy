import React from "react";
import { motion } from "framer-motion";
import { FaWpforms, FaLaptop, FaUserTie, FaEnvelopeOpenText, FaRupeeSign } from "react-icons/fa";

const steps = [
  {
    icon: <FaWpforms className="text-green-600 text-3xl" />,
    title: "Step 1: Submit Application Form",
    desc: "Fill the online application form with basic details and career intent.",
  },
  {
    icon: <FaLaptop className="text-green-600 text-3xl" />,
    title: "Step 2: Screening Test",
    desc: "30-minute online test to assess logic, problem-solving, and attitude.",
  },
  {
    icon: <FaUserTie className="text-green-600 text-3xl" />,
    title: "Step 3: Interview Call",
    desc: "Short personal interview with our admissions team to assess mindset, goals, and commitment.",
  },
  {
    icon: <FaEnvelopeOpenText className="text-green-600 text-3xl" />,
    title: "Step 4: Offer Letter",
    desc: "If selected, you’ll receive an offer with program details, fee plan, and next steps.",
  },
  {
    icon: <FaRupeeSign className="text-green-600 text-3xl" />,
    title: "Step 5: Fee Payment & Onboarding",
    desc: "Secure your seat by paying fees (EMI options available). Begin your pre-course onboarding!",
  },
];

const HowToApply = () => {
  return (
    <section className="bg-gradient-to-b from-white to-green-50 py-16 px-6 md:px-12 lg:px-20">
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
            How to Apply
          </h2>
          <p className="text-green-700 mt-3 max-w-2xl mx-auto">
            We follow a 5-step admission process designed to ensure we admit the most passionate and capable candidates.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-2xl shadow-lg p-6 space-y-4 border-l-4 border-green-600 hover:shadow-2xl transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3">
                {step.icon}
                <h3 className="text-lg font-semibold text-green-900">{step.title}</h3>
              </div>
              <p className="text-green-700">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <a
            href="#apply"
            className="inline-block bg-green-600 text-white font-medium px-8 py-3 rounded-xl shadow-lg hover:bg-green-700 transition"
          >
            Start Your Application
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HowToApply;
