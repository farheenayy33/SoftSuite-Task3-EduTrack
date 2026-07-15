import { useState } from "react";
import { validateUserSignUp } from "../Utills/Validate";
import { useNavigate } from "react-router-dom";

const UserSignUp = () => {
  const navigate = useNavigate();

  const [UserData, setUserData] = useState({
    UserName: "",
    email: "",
    password: "",
    cpassword: "",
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

    const error = validateUserSignUp(UserData);

    if (error) {
      showError(error);
      return;
    }
      console.log("Going to dashboard");

    let users = JSON.parse(localStorage.getItem("UserData")) || [];

    if (!Array.isArray(users)) {
      users = [];
    }

    const userExists = users.some((user) => user.email === UserData.email);

    if (userExists) {
      showError("Email already exists");
      return;
    }

    const newUser = {
      id: Date.now(),
      UserName: UserData.UserName,
      email: UserData.email,
      password: UserData.password,
      cpassword: UserData.cpassword,

      department: "",
      semester: "",
      phone: "",
      role: "Student",
      status: "Active",
      createdAt: new Date().toLocaleDateString(),
    };

    users.push(newUser);

    localStorage.setItem("UserData", JSON.stringify(users));
    localStorage.setItem("CurrentUser", JSON.stringify(newUser));

    setUserData({
      UserName: "",
      email: "",
      password: "",
      cpassword: "",
    });

    navigate("/student-dashboard");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex justify-center items-center min-h-screen bg-gray-100"
    >
      <div className="w-full max-w-lg bg-white rounded-xl shadow-md p-6 m-4">
        <h1
          className="text-center font-bold text-2xl mb-5
          bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent"
        >
          Create your User account
        </h1>

        <div className="flex flex-col gap-4">
          <div>
            <label htmlFor="fname" className="block mb-1 font-medium">
              Enter your Name
            </label>

            <input
              required
              type="text"
              id="fname"
              value={UserData.UserName}
              onChange={(e) =>
                setUserData({
                  ...UserData,
                  UserName: e.target.value,
                })
              }
              className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-grey-200"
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
              value={UserData.email}
              onChange={(e) =>
                setUserData({
                  ...UserData,
                  email: e.target.value,
                })
              }
              className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-grey-200"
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
              value={UserData.password}
              onChange={(e) =>
                setUserData({
                  ...UserData,
                  password: e.target.value,
                })
              }
              className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-grey-200"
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
              value={UserData.cpassword}
              onChange={(e) =>
                setUserData({
                  ...UserData,
                  cpassword: e.target.value,
                })
              }
              className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-grey-200"
            />
          </div>

          {error && (
            <div className="mb-1 text-red-600 text-center font-lg">{error}</div>
          )}

          <button
            type="submit"
            className="mt-2 bg-linear-to-l from-sky-500 to-indigo-500 text-white py-2 rounded-md hover:bg-green-600 active:scale-95 transition duration-200"
          >
            Sign up
          </button>
        </div>
      </div>
    </form>
  );
};

export default UserSignUp;
