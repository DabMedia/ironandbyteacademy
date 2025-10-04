import React from "react";
import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";

const StudentTestimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Riya S.",
      role: "SOC Analyst @ MNC, 2024 Graduate",
      content:
        "I had no background in tech. Now I’m working as a SOC analyst making ₹13.8 LPA. Iron & Byte’s OSL program truly transformed my career.",
    },
    {
      id: 2,
      name: "Aman R.",
      role: "Ethical Hacker, 2024 Batch",
      content:
        "I cracked a private red team role during internship thanks to OSL. The real-world labs and mentorship were game-changers for me.",
    },
    {
      id: 3,
      name: "Kavita M.",
      role: "Digital Forensics Consultant",
      content:
        "The academy’s digital forensics module gave me the confidence to lead investigations. I landed a role in forensic consulting right after graduation.",
    },
    {
      id: 4,
      name: "Suresh P.",
      role: "Penetration Tester @ Startup",
      content:
        "Hands-on exposure with OSCP-style labs helped me crack my first pen-testing interview. The projects made my resume stand out instantly.",
    },
    {
      id: 5,
      name: "Ananya D.",
      role: "Cybersecurity Research Intern",
      content:
        "During my internship, I worked on real red team simulations. That experience gave me a research paper publication opportunity.",
    },
    {
      id: 6,
      name: "Mohammed I.",
      role: "SOC L2 Analyst @ Global Firm",
      content:
        "I was stuck in a non-IT role. Within a year of joining Iron & Byte, I shifted to cybersecurity with a 2x salary hike.",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-green-50 to-green-100 py-20 px-6 md:px-12 lg:px-20">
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
            Student Testimonials 
          </h2>
          <p className="text-lg md:text-xl text-green-700">
            Hear how Iron & Byte Academy transformed careers in cybersecurity.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition flex flex-col gap-4"
            >
              <FaQuoteLeft className="text-green-600 text-3xl" />
              <p className="text-green-800 text-lg italic">
                “{testimonial.content}”
              </p>
              <div className="mt-4">
                <h4 className="font-bold text-green-900">{testimonial.name}</h4>
                <p className="text-sm text-green-600">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudentTestimonials;
