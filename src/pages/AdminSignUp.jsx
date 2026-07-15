import React from "react";
import { useState } from "react";
import { validateAdminSignUp } from "../Utills/Validate";
import { useNavigate } from "react-router-dom";

const AdminSignUp = () => {
  const navigate = useNavigate();


    const [AdminData, setAdminData] = useState({
      AdminName: "",
      email: "",
      password: "",
      cpassword: "",
      adminID: "",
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

    console.log("Submitting Data...");
    console.log(AdminData);

    const error = validateAdminSignUp(AdminData);
    console.log("Validation Error:", error);

    if (error) {
      showError(error);
      return;
    }

    let admins = JSON.parse(localStorage.getItem("AdminData"));
    if (!Array.isArray(admins)) {
      admins = [];
    }
    admins.push(AdminData);
    localStorage.setItem("AdminData", JSON.stringify(admins));
    localStorage.setItem("CurrentAdmin", JSON.stringify(AdminData));

    console.log("Saved Successfully!");

    setAdminData({
      AdminName: "",
      email: "",
      password: "",
      cpassword: "",
      adminID: "",
    });

    navigate("/admin-dashboard");
  };

  return (
    <>
      <div>
        <form
          onSubmit={handleSubmit}
          className="flex justify-center items-center min-h-screen bg-gray-100 "
        >
          <div className="w-full max-w-lg bg-white rounded-xl shadow-md p-6 m-4">
            <h1
              className="text-center font-bold text-2xl mb-5
              bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent"
            >
              Create your Admin account
            </h1>

            <div className="flex flex-col gap-4">
              <div>
                <label htmlFor="Admin-name" className="block mb-1 font-medium">
                  Enter your Name
                </label>

                <input
                  required
                  type="text"
                  value={AdminData.AdminName}
                  id="Admin-name"
                  name="Admin-name"
                  onChange={(e) =>
                    setAdminData({
                      ...AdminData,
                      AdminName: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-grey-200 "
                />
              </div>

              <div>
                <label htmlFor="mail" className="block mb-1 font-medium">
                  Enter Email
                </label>

                <input
                  required
                  type="email"
                  value={AdminData.email}
                  id="mail"
                  name="mail"
                  onChange={(e) =>
                    setAdminData({
                      ...AdminData,
                      email: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-grey-200 "
                />
              </div>

              <div>
                <label htmlFor="pswd" className="block mb-1 font-medium">
                  Enter Password
                </label>

                <input
                  required
                  type="password"
                  value={AdminData.password}
                  id="pswd"
                  name="pswd"
                  onChange={(e) =>
                    setAdminData({
                      ...AdminData,
                      password: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-grey-200"
                />
              </div>

              <div>
                <label htmlFor="cpswd" className="block mb-1 font-medium">
                  Confrim Password
                </label>

                <input
                  required
                  type="password"
                  value={AdminData.cpassword}
                  id="cpswd"
                  name="cpswd"
                  onChange={(e) =>
                    setAdminData({
                      ...AdminData,
                      cpassword: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-grey-200"
                />
              </div>

              <div>
                <label htmlFor="adminID" className="block mb-1 font-medium">
                  Enter your Admin code
                </label>

                <input
                  required
                  type="password"
                  value={AdminData.adminID}
                  id="adminID"
                  name="adminID"
                  onChange={(e) =>
                    setAdminData({
                      ...AdminData,
                      adminID: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-grey-200"
                />
              </div>

              {error && (
                <div className="mb-1 text-red-600 text-center font-lg">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="mt-2 bg-linear-to-l from-sky-500 to-indigo-500 text-white py-2 rounded-md hover:bg-green-600 active:scale-95 transition duration-200"
              >
                Next
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default AdminSignUp;
