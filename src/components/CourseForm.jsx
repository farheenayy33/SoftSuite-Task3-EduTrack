import React from "react";
import { FaXmark } from "react-icons/fa6";
const CourseForm = ({
  courseData,
  setCourseData,
  handleSubmit,
  setShowModal,
  editIndex,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">
          {editIndex !== null ? "Edit Course" : "Add New Course"}
        </h2>
        <button
          onClick={() => setShowModal(false)}
          className="text-2xl font-bold text-gray-500 hover:text-red-500"
        >
           <FaXmark/>
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="font-medium block mb-2">Course Name</label>

            <input
              type="text"
              placeholder="React JS"
              value={courseData.courseName}
              onChange={(e) =>
                setCourseData({
                  ...courseData,
                  courseName: e.target.value,
                })
              }
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>

          <div>
            <label className="font-medium block mb-2">Course Code</label>

            <input
              type="text"
              placeholder="CS401"
              value={courseData.courseCode}
              onChange={(e) =>
                setCourseData({
                  ...courseData,
                  courseCode: e.target.value,
                })
              }
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>

          <div>
            <label className="font-medium block mb-2">Department</label>
            <input
              type="text"
              placeholder="Software Engineering"
              value={courseData.department}
              onChange={(e) =>
                setCourseData({
                  ...courseData,
                  department: e.target.value,
                })
              }
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>

          <div>
            <label className="font-medium block mb-2">Semester</label>

            <input
              type="number"
              placeholder="6"
              value={courseData.semester}
              onChange={(e) =>
                setCourseData({
                  ...courseData,
                  semester: e.target.value,
                })
              }
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>

          <div>
            <label className="font-medium block mb-2">Duration</label>

            <input
              type="text"
              placeholder="3 Months"
              value={courseData.duration}
              onChange={(e) =>
                setCourseData({
                  ...courseData,
                  duration: e.target.value,
                })
              }
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>
        </div>

        <div className="flex justify-end gap-4 mt-8">
          <button
            type="button"
            onClick={() => setShowModal(false)}
            className="px-6 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white px-6 py-2 rounded-lg hover:opacity-90"
          >
            Add Course
          </button>
        </div>
      </form>
    </div>
  );
};

export default CourseForm;
