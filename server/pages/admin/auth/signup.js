"use client"
import CheckingSpinner from "@/components/CheckingSpinner";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import Head from "next/head";
import { useRouter } from "next/router";
import { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


export default function SignUp() {

  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Email Validation functions
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  // Password Validation Minimum 8 chars, at least 1 uppercase, 1 lowercase, 1 number
  const validatePassword = (password) => {
    const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return re.test(password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Frontend validation
    if (!form.email || !form.password || !form.confirmPassword) {
      toast.error("All fields are required");
      return;
    }

    if (!validateEmail(form.email)) {
      toast.error("Invalid email address");
      return;
    }

    if (!validatePassword(form.password)) {
      toast.error(
        "Password must be at least 8 characters with uppercase, lowercase, and number"
      );
      return;
    }

    if (form.password !== form.confirmPassword) {
      toast.error("Password and Confirm Password do not match");
      return;
    }

    try {
        setLoading(true);
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("Signup successful!");
        setTimeout(() => {
          router.push("/admin/auth/signin");
        }, 2000);
      } else {
        toast.error(data.error || "Signup failed");
      }
    } catch (err) {
      toast.error("Something went wrong. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>MySpace | SignUp</title>
        <meta name="description" content="Portfolio/Blog website backend" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <flex className="flex flex-center full-h">
        <div className="loginform">
          <div className="heading">Admin SignUp</div>
          <form className="form" onSubmit={handleSubmit}>
            {/* Email */}
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="input"
            />
            {/* Password */}
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Password"
                className="input"
              />
              <button
                type="button"
                className="toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="password-wrapper">
              <input
                type={showConfirm ? "text" : "password"}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm Password"
                className="input"
              />
              <button
                type="button"
                className="toggle-btn"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? <VisibilityOff /> : <Visibility />}
              </button>
            </div>
            <button type="submit" className="login-button" disabled={loading}>
              {loading ? <>
                <CheckingSpinner /> Creating...
              </> : "SignUp"}
            </button>
          </form>
          <div className="divider">
            <span>&nbsp; Already have an account?&nbsp;
              <a href="/admin/auth/signin">Sign In</a></span>
          </div>
        </div>
      </flex>
    </>
  );
}
