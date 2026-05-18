import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast, } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


export default function StudentLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // Handle Input Change
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validation
  const validate = () => {
    let newErrors = {};

    // Email
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/\S+@\S+\.\S+/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    // Password
    if (!formData.password) {
      newErrors.password =
        "Password is required";

    } else if (
      formData.password.length < 6
    ) {

      newErrors.password =
        "Password must be at least 6 characters";
    }
    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validate()) {
      const toastId = toast.loading(
        "Logging in..."
      );

      try {
        const res = await axios.post(
          "http://localhost:5000/api/auth/login",
          formData
        );

        // Save token
        localStorage.setItem(
          "token",
          res.data.token
        );

        // Save user
        localStorage.setItem(
          "user",
          JSON.stringify(res.data.user)
        );

        // Success Toast
        toast.update(toastId, {
          render: "Login Successful",
          type: "success",
          isLoading: false,
          autoClose: 1000,
        });

        // Navigate
        setTimeout(() => {
          navigate("/student_portal");
        }, 1000);

      } catch (error) {

        toast.update(toastId, {
          render:
            error.response?.data?.message ||
            "Incorrect or Unknown details",
          type: "error",
          isLoading: false,
          autoClose: 2000,
        });
      }
    }
  };
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right, #dbeafe, #c7d2fe)",
        fontFamily: "Arial, sans-serif",
      }}
    >

      {/* Toast */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={true}
      />

      <div
        className="card shadow-lg border-0 p-4"
        style={{
          width: "100%",
          maxWidth: "420px",
          borderRadius: "20px",
        }}
      >

        {/* Heading */}
        <div className="text-center mb-4">

          <h2
            className="fw-bold"
            style={{ color: "#4f46e5" }}
          >
            Student Login
          </h2>

          <p className="text-muted">
            Login to access your hostel dashboard
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>

          {/* Email */}
          <div className="mb-3">

            <label className="form-label fw-semibold">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="form-control shadow-sm"
              value={formData.email}
              onChange={handleChange}
              style={{
                borderRadius: "12px",
                padding: "12px",
              }}
            />

            {errors.email && (
              <small className="text-danger">
                {errors.email}
              </small>
            )}
          </div>

          {/* Password */}
          <div className="mb-4">

            <label className="form-label fw-semibold">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              className="form-control shadow-sm"
              value={formData.password}
              onChange={handleChange}
              style={{
                borderRadius: "12px",
                padding: "12px",
              }}
            />

            {errors.password && (
              <small className="text-danger">
                {errors.password}
              </small>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="btn w-100 shadow"
            style={{
              background: "#4f46e5",
              color: "white",
              borderRadius: "12px",
              padding: "12px",
              fontWeight: "bold",
            }}
          >
            Login
          </button>

        </form>

        {/* Register Link */}
        <p className="text-center mt-4 mb-0 text-muted">

          Not registered?{" "}

          <Link
            to="/register"
            className="text-decoration-none fw-semibold"
            style={{ color: "#4f46e5" }}
          >
            Create Account
          </Link>

        </p>

      </div>
    </div>
  );
}