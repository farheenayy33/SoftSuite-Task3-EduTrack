import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {useNavigate} from 'react-router-dom'
import { FaSearch, FaPencilAlt, FaTrashAlt } from "react-icons/fa";
import EduLogo from "../assets/EduLogo.png";

const BlogManagement = () => {
 const [search, setSearch] = useState("");
 const [blogList, setBlogList] = useState(
   JSON.parse(localStorage.getItem("blogData")) || [],
 );
console.log(blogList);
const navigate = useNavigate();
const submitHandler = (id) => {
  const updatedBlogs = blogList.filter((blog) => blog.id !== id);

  setBlogList(updatedBlogs);

  localStorage.setItem("blogData", JSON.stringify(updatedBlogs));
};

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white flex flex-col sm:flex-row justify-between items-center gap-3 px-4 sm:px-6 py-4 shadow-md">
        <Link to="/">
          <h1 className="text-xl sm:text-2xl font-bold text-center">
            EduTrack Admin
          </h1>
        </Link>
        <div className="flex gap-4">
          {/* <button className="hover:text-black">Profile</button> */}
           <Link
                      to="/admin-dashboard"
                      className=" text-white px-5 py-2 rounded-lg "
                    >
                      Back
                    </Link>
        </div>
      </nav>

      <div className="flex flex-col lg:flex-row">
        <div className="bg-white w-full lg:w-64 shrink-0 shadow-lg p-6">
          <h2 className="text-xl font-bold text-center mb-6">Admin Panel</h2>
          <ul className="space-y-4">
            <li className="bg-sky-500 text-white rounded-lg p-2 text-center">
              Dashboard
            </li>
             <Link to="/admin-dashboard/manage-courses">
                          <li className="hover:bg-gray-200 p-2 rounded-lg cursor-pointer">
                            Manage Courses
                          </li>
                        </Link>
           <Link to="/admin-dashboard/manage-students">
             <li className="hover:bg-gray-200 p-2 rounded-lg cursor-pointer">
               Manage Students
             </li>
           </Link>

           <Link to="/admin-dashboard/manage-teachers">
                         <li className="hover:bg-gray-200 p-2 rounded-lg cursor-pointer">
                           Manage Teachers
                         </li>
                       </Link>
           
            <Link to="/admin-dashboard/blogs-management">
              <li className="hover:bg-gray-200 p-2 rounded-lg cursor-pointer">
                Blogs
              </li>
            </Link>
            
            <li className="hover:bg-gray-200 p-2 rounded-lg cursor-pointer">
              Settings
            </li>
          </ul>
        </div>

        <div className="flex-1 p-3 sm:p-5 lg:p-6">
          <div className="bg-white rounded-xl shadow-md p-4 mb-4 flex flex-col sm:flex-row justify-between items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold">Blogs</h1>
            <Link to="/admin-dashboard/blogs-management/add-blogs">
              <button className="bg-sky-500 text-white rounded-lg px-4 py-2 w-full sm:w-auto">
                Add new Blog
              </button>
            </Link>
          </div>

          <div className="relative w-full mb-4">
            <input
              type="text"
              placeholder="Search blogs..."
              className="w-full bg-white rounded-md py-2 pl-3 pr-10 border border-gray-200 outline-none focus:border-blue-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
              <FaSearch />
            </span>
          </div>

          <div className="bg-white rounded-xl shadow-md p-4 mt-4 overflow-x-auto">
            <table className="w-full border table-auto">
              <thead className="bg-blue-500 text-white">
                <tr>
                  <th className="p-2">#</th>
                  <th className="p-2">Blog</th>
                  <th className="p-2">Category</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Published Date</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody className="text-center">
                {blogList
                  .filter((blog) =>
                    blog.title.toLowerCase().includes(search.toLowerCase()),
                  )
                  .map((blog,index) => (
                    <tr className="border-b" key={blog.id}>
                      <td className="p-3">{index + 1}</td>

                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={blog.thumbnail || EduLogo}
                            alt="Blog"
                            className="w-12 h-12 sm:w-16 sm:h-14 lg:w-20 lg:h-16 rounded-lg object-cover flex-shrink-0"
                          />

                          <div>
                            <h3 className="font-semibold text-sm sm:text-base lg:text-lg text-start">
                              {blog.title}
                            </h3>

                            <p className="text-gray-500 text-[10px] sm:text-xs lg:text-sm text-start">
                              {blog.description}
                            </p>
                          </div>

                      
                        </div>
                      </td>

                      <td className="px-2">{blog.category}</td>

                      <td className="text-green-600 font-semibold">
                        {blog.status}
                      </td>

                      <td>{blog.createdAt}</td>

                      <td>
                        <div className="flex justify-center items-center gap-2">
                          <button
                            onClick={() =>
                              navigate(
                                `/admin-dashboard/blogs-management/add-blogs/${blog.id}`,
                              )
                            }
                          >
                            <FaPencilAlt />
                          </button>

                          <button
                            className="bg-red-200 rounded p-2 mr-2 hover:scale-105 transition"
                            onClick={() => submitHandler(blog.id)}
                          >
                            <FaTrashAlt />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogManagement;
