import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CourseForm from "../components/CourseForm";
import {Link} from 'react-router-dom'
import { FaArrowLeft } from "react-icons/fa";
const ManageCourses = () => {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const [courseData, setCourseData] = useState({
    courseName: "",
    courseCode: "",
    department: "",
    semester: "",
    duration: "",
  });

  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const storedCourses = JSON.parse(localStorage.getItem("Courses")) || [];
    setCourses(storedCourses);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !courseData.courseName ||
      !courseData.courseCode ||
      !courseData.department ||
      !courseData.semester ||
      !courseData.duration
    ) {
      alert("Please fill all fields");
      return;
    }

    let updatedCourses = [...courses];

    if (editIndex !== null) {
      updatedCourses[editIndex] = {
        ...updatedCourses[editIndex],
        ...courseData,
      };
    } else {
      const newCourse = {
        id: Date.now(),
        ...courseData,
        teacherId: null,
        teacherName: "",
        status: "Not Assigned",
      };

      updatedCourses.push(newCourse);
    }

    setCourses(updatedCourses);
    localStorage.setItem("Courses", JSON.stringify(updatedCourses));

    setCourseData({
      courseName: "",
      courseCode: "",
      department: "",
      semester: "",
      duration: "",
    });

    setEditIndex(null);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    const updated = courses.filter((course) => course.id !== id);

    setCourses(updated);
    localStorage.setItem("Courses", JSON.stringify(updated));
  };

  const filteredCourses = courses.filter((course) =>
    course.courseName.toLowerCase().includes(search.toLowerCase()),
  );
  const handleEdit = (id) => {
    const index = courses.findIndex((course) => course.id === id);

    setCourseData({
      courseName: courses[index].courseName,
      courseCode: courses[index].courseCode,
      department: courses[index].department,
      semester: courses[index].semester,
      duration: courses[index].duration,
    });

    setEditIndex(index);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold">Course Management</h1>

          <p className="text-gray-500 mt-1">Add, edit and delete courses.</p>
          <Link
            to="/admin-dashboard"
            className="py-1 font-bold text-3xl hover:text-blue-500"
          >
            <FaArrowLeft />
          </Link>
        </div>

        <div className="flex justify-center align-center gap-4">
          <button
            onClick={() => navigate("/admin-dashboard/assign-teachers")}
            className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white px-5 py-2 rounded-lg hover:opacity-90 text-lg hover:bg-gradient-to-l from-sky-500 to-indigo-500"
          >
            Allocate Teachers
          </button>

          <button
            onClick={() => {
              setCourseData({
                courseName: "",
                courseCode: "",
                department: "",
                semester: "",
                duration: "",
              });

              setEditIndex(null);
              setShowModal(true);
            }}
            className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white px-5 py-2 rounded-lg hover:opacity-90 text-lg hover:bg-gradient-to-l from-sky-500 to-indigo-500 "
          >
            Add Course
          </button>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-5">
          <div className="w-full max-w-3xl">
            <CourseForm
              courseData={courseData}
              setCourseData={setCourseData}
              handleSubmit={handleSubmit}
              setShowModal={setShowModal}
              editIndex={editIndex}
            />
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-md p-6 overflow-x-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-5">
          <h2 className="text-xl font-semibold">All Courses</h2>

          <input
            type="text"
            placeholder="Search Course..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-3 py-2 w-full md:w-72 outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>

        <table className="w-full">
          <thead className="bg-sky-500 text-white">
            <tr>
              <th className="p-3">Course</th>
              <th className="p-3">Code</th>
              <th className="p-3">Department</th>
              <th className="p-3">Semester</th>
              <th className="p-3">Duration</th>
              <th className="p-3">Teacher</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody className="text-center">
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <tr key={course.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{course.courseName}</td>

                  <td>{course.courseCode}</td>

                  <td>{course.department}</td>

                  <td>{course.semester}</td>

                  <td>{course.duration}</td>
                  <td>
                    {course.teacherName?.trim() ? (
                      <span className="text-green-600 font-medium">
                        {course.teacherName}
                      </span>
                    ) : (
                      <span className="text-red-500  font-medium">
                        Not Assigned
                      </span>
                    )}
                  </td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm ${
                        course.status === "Assigned"
                          ? "bg-green-500 rounded"
                          : "bg-red-500 rounded"
                      }`}
                    >
                      {course.status}
                    </span>
                  </td>

                  <td className="space-x-2">
                    <button
                      onClick={() => handleEdit(course.id)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(course.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="p-6 text-gray-500 font-medium">
                  No Courses Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageCourses;
