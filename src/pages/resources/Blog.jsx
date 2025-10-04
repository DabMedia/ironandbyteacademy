import React from "react";
import { motion } from "framer-motion";
import { FaBookOpen, FaCalendarAlt } from "react-icons/fa";

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: "Subnetting for Dummies – 2025 Edition",
      date: "Sept 25, 2025",
      description:
        "A beginner-friendly guide to mastering subnetting with examples, shortcuts, and practice exercises.",
      image: "/images/subnetting.jpg",
      link: "#",
    },
    {
      id: 2,
      title: "Top 10 Cybersecurity Certifications in 2025",
      date: "Sept 15, 2025",
      description:
        "Explore the most valuable certifications in offensive and defensive security this year.",
      image: "/images/certs.jpg",
      link: "#",
    },
    {
      id: 3,
      title: "How to Build a Career in Offensive Security",
      date: "Sept 5, 2025",
      description:
        "Step-by-step roadmap to becoming a penetration tester and red team expert.",
      image: "/images/career.jpg",
      link: "#",
    },
  ];

  const featured = posts[0]; // first post as featured
  const others = posts.slice(1);

  return (
    <section className="bg-gradient-to-b from-green-50 to-green-100 py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">
            Blog
          </h2>
          <p className="text-lg md:text-xl text-green-700">
            Weekly insights, cheat sheets, and career guides.
          </p>
        </motion.div>

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <img
            src={featured.image}
            alt={featured.title}
            className="w-full h-80 object-cover"
          />
          <div className="p-8 space-y-4">
            <div className="flex items-center text-green-600 text-sm gap-2">
              <FaCalendarAlt /> {featured.date}
            </div>
            <h3 className="text-2xl font-bold text-green-900">
              {featured.title}
            </h3>
            <p className="text-green-700">{featured.description}</p>
            <a
              href={featured.link}
              className="inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-800 transition"
            >
              <FaBookOpen /> Read More
            </a>
          </div>
        </motion.div>

        {/* Other Posts Grid */}
        <div>
          <h3 className="text-2xl font-bold text-green-900 mb-8">
            More Articles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {others.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6 space-y-4">
                  <div className="flex items-center text-green-600 text-sm gap-2">
                    <FaCalendarAlt /> {post.date}
                  </div>
                  <h4 className="text-xl font-bold text-green-900">
                    {post.title}
                  </h4>
                  <p className="text-green-700">{post.description}</p>
                  <a
                    href={post.link}
                    className="inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-800 transition"
                  >
                    <FaBookOpen /> Read More
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
