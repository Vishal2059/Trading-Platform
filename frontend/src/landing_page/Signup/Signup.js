import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import { BACKEND_URL, DASHBOARD_URL } from "../../config";

function Signup({ setShowLogin }) {
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
    username: "",
  });

  const { email, password, username } = inputValue;

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue({ ...inputValue, [name]: value });
  };

  const handleError = (err) =>
    toast.error(err, { position: "bottom-left" });

  const handleSuccess = (msg) =>
    toast.success(msg, { position: "bottom-right" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        `${BACKEND_URL}/signup`,
        { ...inputValue },
        { withCredentials: true }
      );

      const { success, message } = data;

      if (success) {
        handleSuccess(message);
        setInputValue({ email: "", password: "", username: "" });

        // ✅ Redirect to dashboard (3001)
        setTimeout(() => {
          window.location.href = DASHBOARD_URL;
        }, 1000);
      } else {
        handleError(message);
      }
    } catch (err) {
      console.log(err);
      handleError("Something went wrong!");
    }
  };

  return (
    <div className="container">
      <div className="row text-center">
        <h1 className="fs-2 mt-5 pt-5">
          Open a free demat and trading account online
        </h1>
        <p className="fs-5 mt-2">
          Start investing brokerage free and join a community of 1.6+ crore investors and traders
        </p>

        <div className="row align-items-center mt-4">
          <div className="col-md-6 text-center">
            <img
              src="media/images/account_open.svg"
              alt="Open Account"
              className="img-fluid"
            />
          </div>

          <div className="col-md-6">
            <form onSubmit={handleSubmit} className="form-control p-4">
              <h2 className="text-center mb-4">Signup Account</h2>

              <div className="mb-3 row align-items-center">
                <label className="col-auto col-form-label">Email</label>
                <div className="col">
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={handleOnChange}
                    required
                  />
                </div>
              </div>

              <div className="mb-3 row align-items-center">
                <label className="col-auto col-form-label">Username</label>
                <div className="col">
                  <input
                    type="text"
                    name="username"
                    className="form-control"
                    placeholder="Enter your username"
                    value={username}
                    onChange={handleOnChange}
                    required
                  />
                </div>
              </div>

              <div className="mb-3 row align-items-center">
                <label className="col-auto col-form-label">Password</label>
                <div className="col">
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={handleOnChange}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Submit
              </button>

              <p className="text-center mt-3">
                Already have an account?{" "}
                <button
                  className="btn btn-link"
                  type="button"
                  onClick={() => setShowLogin(true)}
                >
                  Login
                </button>
              </p>
            </form>

            <ToastContainer />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;