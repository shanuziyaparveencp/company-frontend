import React from 'react';
import { Link } from 'react-router-dom';
import { Blog } from './types/blogs';

interface BlogCardProps {
  blog: Blog;
}

const BlogCard: React.FC<BlogCardProps> = ({ blog }) => {
  return (
    <div className="w-full">
      <Link 
        to={`/blogs/${blog.slug}`} 
        className="block rounded-2xl overflow-hidden bg-white/5 border border-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,245,255,0.2)]"
      >
        <div className="relative pt-[60%] overflow-hidden">
          <img
            src={blog.image}
            loading="lazy"
            alt={blog.title}
            className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          />
        </div>
        <div className="p-6">
          <div className="text-sm font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
            {blog.date}
          </div>
          <div className="my-2">
            <h2 className="text-2xl font-bold text-white leading-tight mb-3 line-clamp-2">
              {blog.title}
            </h2>
          </div>
          <p className="text-gray-400 line-clamp-2">{blog.excerpt}</p>
        </div>
      </Link>
    </div>
  );
};

export default BlogCard;
