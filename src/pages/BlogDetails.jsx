import React from 'react'
import { useParams } from 'react-router-dom'
const BlogDetails = () => {
    const {id}=useParams();
const blogs = JSON.parse(localStorage.getItem("blogData")) || [];
console.log(blogs)
const blog = blogs.find((b) => b.id === Number(id));
  return (
    <div className="">
      <div className="">
        <div className="w-full h-[450px] overflow-hidden rounded-2xl bg-gray-100">
          <img
            src={blog.thumbnail}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex gap-4 mt-5 text-gray-600 w-full p-4">
          <p>{blog.category}</p>
          <p>{blog.createdAt}</p>
          <p className="bg-green-200 rounded-3xl w-30 h-7 text-center">
            {blog.status}
          </p>
        </div>
        <div className="flex flex-col gap-4 mt-1 pl-12 pr-12 pt-5 text-start">
          <h1 className="text-5xl font-bold text-center ">{blog.title}</h1>
          <p className="text-[20px] font-semibold ">{blog.description}</p>
          <p className="text-[20px] ">{blog.content}</p>
        </div>
      </div>

    </div>
  );
}

export default BlogDetails