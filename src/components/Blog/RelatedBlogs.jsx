import React from "react";
import { Link } from "react-router-dom";

export default function RelatedBlogs({ blog }) {
  const arabicDate = new Date(blog.date).toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });
  return (
    <div className="group bg-[#161616] rounded-2xl border border-[#262626] hover:border-orange-500/30 transition-all duration-300 overflow-hidden">
      <Link to={`/blog/${blog.slug}`}>
        <div className="relative h-48 overflow-hidden">
          <img alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={blog.image} />
          <div className="absolute top-3 right-3"><span className="px-2 py-1 bg-orange-500 text-white text-xs font-semibold rounded-lg">{blog.category}</span></div>
        </div>
        <div className="p-5">
          <h3 className="font-bold text-white mb-2 line-clamp-2 group-hover:text-orange-500 transition-colors">{blog.title}</h3>
          <div className="flex items-center gap-2 text-xs text-neutral-500"><i className="fa-regular fa-calendar"></i><span>{arabicDate}</span><span className="w-1 h-1 bg-neutral-600 rounded-full"></span><i className="fa-regular fa-clock"></i><span>{blog.readTime}</span></div>
        </div>
      </Link>
    </div>
  );
}