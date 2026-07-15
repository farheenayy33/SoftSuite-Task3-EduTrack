import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaCalendarAlt } from "react-icons/fa";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const storedBlogs = JSON.parse( localStorage.getItem("blogData")) || [];

    setBlogs(storedBlogs.reverse());
  }, []);

  const filteredBlogs = blogs.filter((blog) => {
    return (
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.category.toLowerCase().includes(search.toLowerCase()) ||
      blog.description.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="min-h-screen bg-gray-100">
 

      <div className="bg-gradient-to-r from-sky-500 to-indigo-600 py-12 text-white">
        <div className="max-w-7xl mx-auto px-5 flex justify-between">
          <h1 className="text-4xl font-bold mb-3">Explore Our Blogs</h1>
          <Link to='/'><button>Home</button></Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-5 mt-8">
        <div className="relative max-w-lg w-full">
          <input
            type="text"
            placeholder="Search Blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full  bg-white border rounded-lg py-3 pl-5 pr-12 outline-none focus:border-sky-500"
          />

          <FaSearch className="absolute right-4 top-4 text-gray-500" />
        </div>
      </div>

   

      <div className="max-w-7xl mx-auto px-5 py-10">
        {filteredBlogs.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-10 text-center">
            <h2 className="text-3xl font-bold text-gray-700">No Blogs Found</h2>

            <p className="mt-3 text-gray-500">
              Blogs published by admin will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl duration-300"
              >
                <img
                  src={blog.thumbnail}
                  alt={blog.title}
                  className="w-full h-56 object-cover"
                />

                <div className="p-5">
                  <span className="inline-block bg-sky-100 text-sky-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {blog.category}
                  </span>

                  <h2 className="text-2xl font-bold mt-4">{blog.title}</h2>

                  <p className="text-gray-600 mt-3 line-clamp-3">
                    {blog.description}
                  </p>

                  <div className="flex justify-between items-center mt-5 text-gray-500 text-sm">
                    <div className="flex items-center gap-2">
                      <FaCalendarAlt />
                      {blog.createdAt}
                    </div>

                    {/* <div className="flex items-center gap-2">
                      <FaFolder />
                      {blog.category}
                    </div> */}
                  </div>

                  <Link to={`/blogs/${blog.id}`}>
                    <button className="mt-6 w-full bg-sky-500 hover:bg-sky-600 text-white py-3 rounded-lg font-semibold">
                      Read More
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blogs;
