import { useState } from "react";
import { validateTeacherSignUp } from "../Utills/Validate";
import { useNavigate } from "react-router-dom";

const TeacherSignup = () => {
  const navigate = useNavigate();

  const [TeacherData, setTeacherData] = useState({
    TeacherName: "",
    email: "",
    password: "",
    cpassword: "",
    TeacherID: "",
  });

  const [error, setError] = useState("");

  const showError = (msg) => {
    setError(msg);

    setTimeout(() => {
      setError("");
    }, 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const error = validateTeacherSignUp(TeacherData);

    if (error) {
      showError(error);
      return;
    }

    let teacher = JSON.parse(localStorage.getItem("TeacherData")) || [];

    if (!Array.isArray(teacher)) {
      teacher = [];
    }

   
    const newTeacher = {
      id: Date.now(),
      ...TeacherData,
    };

    teacher.push(newTeacher);

    localStorage.setItem("TeacherData", JSON.stringify(teacher));

    localStorage.setItem("CurrentTeacher", JSON.stringify(newTeacher));
  

    setTeacherData({
      TeacherName: "",
      email: "",
      password: "",
      cpassword: "",
      TeacherID: "",
    });

    navigate("/teacher-dashboard");
  };

  return (
    <>
      <div>
        <form
          onSubmit={handleSubmit}
          className="flex justify-center items-center min-h-screen bg-gray-100"
        >
          <div className="w-full max-w-lg bg-white rounded-xl shadow-md p-6 m-4">
            <h1 className="text-center font-bold text-2xl mb-5 bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent">
              Create your Teacher account
            </h1>

            <div className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="teacher-name"
                  className="block mb-1 font-medium"
                >
                  Enter your Name
                </label>

                <input
                  required
                  type="text"
                  id="teacher-name"
                  value={TeacherData.TeacherName}
                  onChange={(e) =>
                    setTeacherData({
                      ...TeacherData,
                      TeacherName: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2"
                />
              </div>

              <div>
                <label htmlFor="mail" className="block mb-1 font-medium">
                  Enter Email
                </label>

                <input
                  required
                  type="email"
                  id="mail"
                  value={TeacherData.email}
                  onChange={(e) =>
                    setTeacherData({
                      ...TeacherData,
                      email: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2"
                />
              </div>

              <div>
                <label htmlFor="pswd" className="block mb-1 font-medium">
                  Enter Password
                </label>

                <input
                  required
                  type="password"
                  id="pswd"
                  value={TeacherData.password}
                  onChange={(e) =>
                    setTeacherData({
                      ...TeacherData,
                      password: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2"
                />
              </div>
              <div>
                <label htmlFor="cpswd" className="block mb-1 font-medium">
                  Confirm Password
                </label>

                <input
                  required
                  type="password"
                  id="cpswd"
                  value={TeacherData.cpassword}
                  onChange={(e) =>
                    setTeacherData({
                      ...TeacherData,
                      cpassword: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2"
                />
              </div>

              <div>
                <label htmlFor="teacherID" className="block mb-1 font-medium">
                  Enter Teacher ID
                </label>

                <input
                  required
                  type="text"
                  id="teacherID"
                  value={TeacherData.TeacherID}
                  onChange={(e) =>
                    setTeacherData({
                      ...TeacherData,
                      TeacherID: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2"
                />
              </div>

              {error && (
                <div className="text-red-600 text-center font-medium">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="mt-2 bg-gradient-to-r from-sky-500 to-indigo-500 text-white py-2 rounded-md hover:opacity-90 active:scale-95 transition"
              >
                Sign Up
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default TeacherSignup;