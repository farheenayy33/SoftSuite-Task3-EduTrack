import  { useState, useRef ,useEffect} from "react";
import { useNavigate,useParams} from "react-router-dom";
const AddBlog = () => {
    const navigate=useNavigate()
  const [blogData, setBlogData] = useState({
    title: "",
    description: "",
    content: "",
    category: "",
    thumbnail: null,
  });

  const {id} =useParams()
  console.log(id);
  useEffect(() => {
    if (!id) return;

    const blogs = JSON.parse(localStorage.getItem("blogData")) || [];

    const blog = blogs.find((b) => b.id === Number(id));

    if (blog) {
      setBlogData({
        title: blog.title,
        description: blog.description,
        content: blog.content,
        category: blog.category,
        thumbnail: blog.thumbnail,
      });

      setPreview(blog.thumbnail);
    }
  }, [id]);
  
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      blogData.title.trim() === "" ||
      blogData.description.trim() === "" ||
      blogData.content.trim() === "" ||
      blogData.category === "" ||
      blogData.thumbnail === null
    ) {
      alert("Please fill all fields.");
      return;
    }

    let blogs = JSON.parse(localStorage.getItem("blogData")) || [];

    if (id) {
      
      blogs = blogs.map((blog) =>
        blog.id === Number(id)
          ? {
              ...blog, 
              ...blogData, 
            }
          : blog,
      );

      alert("Blog Updated Successfully!");
    } else {
     
      const newBlog = {
        id: Date.now(),
        ...blogData,
        status: "Published",
        createdAt: new Date().toLocaleDateString(),
      };

      blogs.push(newBlog);

      alert("Blog Published Successfully!");
    }

    localStorage.setItem("blogData", JSON.stringify(blogs));
    navigate("/admin-dashboard/blogs-management");

    setBlogData({
      title: "",
      description: "",
      content: "",
      category: "",
      thumbnail: null,
    });

    setPreview(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-blue-100 rounded-lg p-4 mb-6">
          <h1 className="text-3xl font-bold text-center">Create New Blog</h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-xl shadow p-5 mb-6">
            <label className="block font-semibold text-lg mb-2">
              Blog Title
            </label>

            <input
              type="text"
              value={blogData.title}
              onChange={(e) =>
                setBlogData((prev) => ({
                  ...prev,
                  title: e.target.value,
                }))
              }
              placeholder="Enter blog title..."
              className="w-full h-12 border rounded-lg px-4 outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow p-5">
                <label className="block font-semibold mb-2">
                  Short Description
                </label>

                <textarea
                  rows="4"
                  value={blogData.description}
                  onChange={(e) =>
                    setBlogData((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Write a short description..."
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                />
              </div>

              <div className="bg-white rounded-xl shadow p-5">
                <label className="block font-semibold mb-2">Blog Content</label>

                <textarea
                  rows="18"
                  value={blogData.content}
                  onChange={(e) =>
                    setBlogData((prev) => ({
                      ...prev,
                      content: e.target.value,
                    }))
                  }
                  placeholder="Write your blog here..."
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow p-5">
                <label className="block font-semibold mb-3">
                  Featured Image
                </label>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];

                    if (!file) return;

                    const reader = new FileReader();

                    reader.onloadend = () => {
                      setBlogData((prev) => ({
                        ...prev,
                        thumbnail: reader.result,
                      }));

                      setPreview(reader.result);
                    };

                    reader.readAsDataURL(file);
                  }}
                  className="w-full"
                />

                {preview && (
                  <img
                    src={preview}
                    alt="Preview"
                    className="mt-4 w-full h-52 object-cover rounded-lg border"
                  />
                )}
              </div>

              <div className="bg-white rounded-xl shadow p-5">
                <label className="block font-semibold mb-2">Category</label>

                <select
                  value={blogData.category}
                  onChange={(e) =>
                    setBlogData((prev) => ({
                      ...prev,
                      category: e.target.value,
                    }))
                  }
                  className="w-full h-11 border rounded-lg px-3 outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="">Select Category</option>
                  <option value="Technology">Technology</option>
                  <option value="Business">Business</option>
                  <option value="Education">Education</option>
                  <option value="Health">Health</option>
                  <option value="Sports">Sports</option>
                  <option value="Lifestyle">Lifestyle</option>
                </select>
              </div>

              <div className="bg-white rounded-xl shadow p-5 space-y-3">
                {/* <button
                  type="button"
                  className="w-full bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700"
                >
                  Save Draft
                </button> */}

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                >
                  Publish Blog
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBlog;
