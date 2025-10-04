import React from "react";
import { motion } from "framer-motion";
import { FaVideo, FaChalkboardTeacher, FaCalendarAlt } from "react-icons/fa";

const EventsWebinars = () => {
    const events = [
        {
            id: 1,
            title: "Webinar: OSCP vs CEH – What’s Better?",
            date: "Oct 10, 2025",
            type: "Webinar",
            description:
                "An in-depth comparison of OSCP and CEH certifications to help you choose the right career path.",
            icon: <FaVideo className="text-green-600 text-3xl" />,
            link: "#",
        },
        {
            id: 2,
            title: "Workshop: How to Write a Cyber Resume",
            date: "Oct 20, 2025",
            type: "Workshop",
            description:
                "Hands-on workshop on crafting a standout cybersecurity resume that gets recruiter attention.",
            icon: <FaChalkboardTeacher className="text-green-600 text-3xl" />,
            link: "#",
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
                        Events & Webinars
                    </h2>
                    <p className="text-lg md:text-xl text-green-700">
                        Join our upcoming webinars and workshops to stay ahead in your cybersecurity career.
                    </p>
                </motion.div>

                {/* Events Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {events.map((event, index) => (
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition flex flex-col gap-4"
                        >
                            <div className="flex items-center gap-3">
                                {event.icon}
                                <span className="text-green-700 font-semibold">{event.type}</span>
                            </div>
                            <h3 className="text-xl font-bold text-green-900">{event.title}</h3>
                            <div className="flex items-center text-green-600 text-sm gap-2">
                                <FaCalendarAlt /> {event.date}
                            </div>
                            <p className="text-green-700">{event.description}</p>
                            <a
                                href={event.link}
                                className="mt-auto inline-block text-green-600 font-semibold hover:text-green-800 transition"
                            >
                                📌 Register Now
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EventsWebinars;
