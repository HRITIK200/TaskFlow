import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation, useNavigate, Link } from "react-router-dom";

import { loginSchema } from "../features/auth/schemas/authSchemas";
import FormField from "../components/FormField";
import useAuth from "../hooks/useAuth";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values) {
    // Demo login: no backend verification yet.
    login(values.email.trim());

    const destination =
      location.state?.from?.pathname || "/dashboard";

    navigate(destination, { replace: true });
  }

  return (
    <div className="auth-container">
      <form
        className="auth-form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <h1>Welcome Back</h1>
        <p>Login to your TaskFlow account.</p>

        <FormField
          label="Email"
          type="email"
          placeholder="Enter your email"
          registration={register("email")}
          error={errors.email}
        />

        <FormField
          label="Password"
          type="password"
          placeholder="Enter your password"
          registration={register("password")}
          error={errors.password}
        />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "Login"}
        </button>

        <p>
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;