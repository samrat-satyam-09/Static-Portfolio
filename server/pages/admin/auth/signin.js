"use client"
import { useEffect, useState } from "react";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useRouter } from "next/router";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CheckingSpinner from "@/components/CheckingSpinner";
import { signIn, useSession } from "next-auth/react";
import Head from "next/head";

export default function signin() {

  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/admin");
    }
  }, [status, router]);

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Email validation
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Frontend validation
    if (!form.email || !form.password) {
      toast.error("All fields are required");
      return;
    }

    if (!validateEmail(form.email)) {
      toast.error("Invalid email address");
      return;
    }

    try {
      setLoading(true)
      const res = await signIn("credentials", {
        redirect: false, // prevent automatic redirect
        email: form.email,
        password: form.password,
      });

      if (!res.error) {
        toast.success("Login successful!");
        setTimeout(() => {
          router.push("/admin");
        }, 2000);
      } else {
        toast.error(res.error || "Invalid credentials");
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
        <title>MySpace | Login</title>
        <meta name="description" content="Portfolio/Blog website backend" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <flex className="flex flex-center full-h">
        <div className="loginform">
          <div className="heading">Admin Sign In</div>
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
            <button type="submit" className="login-button" disabled={loading}>
              {loading ? <>
                <CheckingSpinner /> Checking...
              </> : "Sign In"}
            </button>
          </form>
          <div className="divider">
            <span>&nbsp; Create a new account?&nbsp;
              <a href="/admin/auth/signup">SignUp</a></span>
          </div>
        </div>
      </flex>
    </>
  );
}
