import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate, Link } from "react-router-dom";

export default function StudentLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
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

    // Name Validation

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }

    // Email Validation

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    // Password Validation

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {

      // Save User Data in Local Storage

      const user = {
        name: formData.name,
        email: formData.email,
        role: "Student",
      };

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      // Navigate to Student Dashboard

      navigate("/student_portal");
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
            style={{
              color: "#4f46e5",
            }}
          >
            Student Login
          </h2>

          <p className="text-muted">
            Login to access your hostel dashboard
          </p>
        </div>

        {/* Form */}

        <form onSubmit={handleSubmit}>

          {/* Full Name */}

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              className="form-control shadow-sm"
              value={formData.name}
              onChange={handleChange}
              style={{
                borderRadius: "12px",
                padding: "12px",
              }}
            />

            {errors.name && (
              <small className="text-danger">
                {errors.name}
              </small>
            )}
          </div>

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

          {/* Login Button */}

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
}import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate, Link } from "react-router-dom";

export default function StudentLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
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

    // Name Validation

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }

    // Email Validation

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    // Password Validation

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {

      // Save User Data in Local Storage

      const user = {
        name: formData.name,
        email: formData.email,
        role: "Student",
      };

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      // Navigate to Student Dashboard

      navigate("/student_portal");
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
            style={{
              color: "#4f46e5",
            }}
          >
            Student Login
          </h2>

          <p className="text-muted">
            Login to access your hostel dashboard
          </p>
        </div>

        {/* Form */}

        <form onSubmit={handleSubmit}>

          {/* Full Name */}

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              className="form-control shadow-sm"
              value={formData.name}
              onChange={handleChange}
              style={{
                borderRadius: "12px",
                padding: "12px",
              }}
            />

            {errors.name && (
              <small className="text-danger">
                {errors.name}
              </small>
            )}
          </div>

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

          {/* Login Button */}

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
}import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate, Link } from "react-router-dom";

export default function StudentLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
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

    // Name Validation

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }

    // Email Validation

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    // Password Validation

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {

      // Save User Data in Local Storage

      const user = {
        name: formData.name,
        email: formData.email,
        role: "Student",
      };

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      // Navigate to Student Dashboard

      navigate("/student_portal");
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
            style={{
              color: "#4f46e5",
            }}
          >
            Student Login
          </h2>

          <p className="text-muted">
            Login to access your hostel dashboard
          </p>
        </div>

        {/* Form */}

        <form onSubmit={handleSubmit}>

          {/* Full Name */}

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              className="form-control shadow-sm"
              value={formData.name}
              onChange={handleChange}
              style={{
                borderRadius: "12px",
                padding: "12px",
              }}
            />

            {errors.name && (
              <small className="text-danger">
                {errors.name}
              </small>
            )}
          </div>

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

          {/* Login Button */}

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
}import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate, Link } from "react-router-dom";

export default function StudentLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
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

    // Name Validation

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }

    // Email Validation

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    // Password Validation

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {

      // Save User Data in Local Storage

      const user = {
        name: formData.name,
        email: formData.email,
        role: "Student",
      };

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      // Navigate to Student Dashboard

      navigate("/student_portal");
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
            style={{
              color: "#4f46e5",
            }}
          >
            Student Login
          </h2>

          <p className="text-muted">
            Login to access your hostel dashboard
          </p>
        </div>

        {/* Form */}

        <form onSubmit={handleSubmit}>

          {/* Full Name */}

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              className="form-control shadow-sm"
              value={formData.name}
              onChange={handleChange}
              style={{
                borderRadius: "12px",
                padding: "12px",
              }}
            />

            {errors.name && (
              <small className="text-danger">
                {errors.name}
              </small>
            )}
          </div>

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

          {/* Login Button */}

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
}import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate, Link } from "react-router-dom";

export default function StudentLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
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

    // Name Validation

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }

    // Email Validation

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    // Password Validation

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {

      // Save User Data in Local Storage

      const user = {
        name: formData.name,
        email: formData.email,
        role: "Student",
      };

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      // Navigate to Student Dashboard

      navigate("/student_portal");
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
            style={{
              color: "#4f46e5",
            }}
          >
            Student Login
          </h2>

          <p className="text-muted">
            Login to access your hostel dashboard
          </p>
        </div>

        {/* Form */}

        <form onSubmit={handleSubmit}>

          {/* Full Name */}

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              className="form-control shadow-sm"
              value={formData.name}
              onChange={handleChange}
              style={{
                borderRadius: "12px",
                padding: "12px",
              }}
            />

            {errors.name && (
              <small className="text-danger">
                {errors.name}
              </small>
            )}
          </div>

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

          {/* Login Button */}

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