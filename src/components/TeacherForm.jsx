import React from "react";
import { FaXmark } from "react-icons/fa6";
const TeacherForm = ({
  teacherData,
  setTeacherData,
  handleSubmit,
  editIndex,
  setShowModal,
}) => {
  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-4">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">
            {editIndex === null ? "Add Teacher" : "Edit Teacher"}
          </h2>

          <button
            onClick={() => setShowModal(false)}
            className="text-2xl font-bold text-gray-500 hover:text-red-500"
          >
                      <FaXmark/>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block mb-2 font-medium">Teacher Name</label>

              <input
                type="text"
                required
                value={teacherData.TeacherName}
                onChange={(e) =>
                  setTeacherData({
                    ...teacherData,
                    TeacherName: e.target.value,
                  })
                }
                placeholder="John Smith"
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Teacher ID</label>

              <input
                type="text"
                required
                value={teacherData.TeacherID}
                onChange={(e) =>
                  setTeacherData({
                    ...teacherData,
                    TeacherID: e.target.value,
                  })
                }
                placeholder="T-101"
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Email</label>

              <input
                type="email"
                required
                value={teacherData.email}
                onChange={(e) =>
                  setTeacherData({
                    ...teacherData,
                    email: e.target.value,
                  })
                }
                placeholder="teacher@gmail.com"
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Department</label>

              <input
                type="text"
                required
                value={teacherData.department}
                onChange={(e) =>
                  setTeacherData({
                    ...teacherData,
                    department: e.target.value,
                  })
                }
                placeholder="Software Engineering"
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Qualification</label>

              <input
                type="text"
                required
                value={teacherData.qualification}
                onChange={(e) =>
                  setTeacherData({
                    ...teacherData,
                    qualification: e.target.value,
                  })
                }
                placeholder="MS Computer Science"
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Experience</label>

              <input
                type="text"
                required
                value={teacherData.experience}
                onChange={(e) =>
                  setTeacherData({
                    ...teacherData,
                    experience: e.target.value,
                  })
                }
                placeholder="5 Years"
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-8">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="px-5 py-2 rounded-lg border hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white px-6 py-2 rounded-lg hover:opacity-90"
            >
              {editIndex === null ? "Add Teacher" : "Update Teacher"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TeacherForm;
