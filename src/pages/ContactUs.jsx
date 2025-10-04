import React from "react";
import { motion } from "framer-motion";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

const ContactUs = () => {
  return (
    <section className="relative py-20 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-green-100 to-green-50">


      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start text-white">

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-4xl font-bold text-green-700">Get in Touch</h2>
          <p className="text-lg md:text-xl text-black">
            Have questions or want to know more about our cybersecurity programs? Reach out to us!
          </p>

          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <FiPhone className="text-green-300 text-2xl" />
              <span className="text-black text-lg">+91 8249130282</span>
            </div>
            <div className="flex items-center space-x-4">
              <FiMail className="text-green-300 text-2xl" />
              <span className="text-black text-lg">info@ironandbyte.online</span>
            </div>
            <div className="flex items-center space-x-4">
              <FiMapPin className="text-green-300 text-2xl" />
              <span className="text-black text-lg">3rd Floor, D-124, Koelnagar, Rourkela, Odisha - 769014</span>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <form className="backdrop-blur-md p-8 rounded-2xl shadow-xl space-y-3">
            <h3 className="text-2xl font-bold text-green-400 mb-4">Send Us a Message</h3>
            
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-lg text-white border-reen-200 placeholder-green-200 focus:outline-none focus:ring-2 focus:ring-green-300"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 rounded-lg bg-green-700 bg-opacity-50 text-white placeholder-green-200 focus:outline-none focus:ring-2 focus:ring-green-300"
              />
              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full px-4 py-3 rounded-lg bg-green-700 bg-opacity-50 text-white placeholder-green-200 focus:outline-none focus:ring-2 focus:ring-green-300"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-green-300 hover:bg-green-400 text-green-900 px-6 py-2 rounded-sm font-semibold transition-all"
            >
              Submit
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default ContactUs;
