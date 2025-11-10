import React from "react";
import { motion } from "framer-motion";

interface Blog {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  category: string;
  slug: string;
}

interface BlogListProps {
  blogs: Blog[];
}

const BlogList: React.FC<BlogListProps> = ({ blogs }) => {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-32">
        {blogs.map((blog, index) => (
          <motion.div
            key={blog.id}
            className={`flex flex-col lg:flex-row items-center gap-16 ${
              index % 2 !== 0 ? "lg:flex-row-reverse" : ""
            }`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.2 },
              },
            }}
          >
            {/* Image Side */}
            <motion.div
              className="w-full lg:w-1/2 flex justify-center"
              variants={{
                hidden: { opacity: 0, x: index % 2 === 0 ? -120 : 120 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.8, ease: "easeOut" },
                },
              }}
            >
              <div className="relative overflow-hidden rounded-3xl shadow-xl w-full h-[420px]">
                <motion.img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover rounded-3xl"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="absolute bottom-4 left-4 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {blog.category}
                </div>
              </div>
            </motion.div>

            {/* Text Side */}
            <motion.div
              className="w-full lg:w-1/2 space-y-5"
              variants={{
                hidden: { opacity: 0, x: index % 2 === 0 ? 120 : -120 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.8, ease: "easeOut" },
                },
              }}
            >
              <h3 className="text-3xl lg:text-4xl font-bold text-slate-300 leading-tight">
                {blog.title}
              </h3>

              <p className="text-slate-600 text-lg leading-relaxed">
                {blog.excerpt}
              </p>

              <div className="text-sm text-gray-500">
                <span>{blog.date}</span>
              </div>

              <motion.a
                href={`/blogs/${blog.slug}`}
                className="inline-flex items-center gap-2 px-6 py-2.5 border border-indigo-500 text-indigo-600 font-semibold rounded-full hover:bg-indigo-50 transition-all duration-300"
                whileHover={{ x: 5 }}
              >
                Read More →
              </motion.a>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BlogList;
