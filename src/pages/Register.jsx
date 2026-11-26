import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";

import {
  registerSchema,
} from "../features/auth/schemas/authSchemas";

import FormField from "../components/FormField";
import useAuth from "../hooks/useAuth";

function Register() {
  const navigate = useNavigate();
  const { register: createAccount } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values) {
    // Confirm password is only for frontend validation.
    // It is not needed by our demo auth function.
    createAccount(
      values.name.trim(),
      values.email.trim()
    );

    navigate("/dashboard", { replace: true });
  }

  return (
    <div className="auth-container">
      <form
        className="auth-form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <h1>Create Account</h1>
        <p>Start managing your projects with TaskFlow.</p>

        <FormField
          label="Full Name"
          placeholder="Enter your name"
          registration={register("name")}
          error={errors.name}
        />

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
          placeholder="Create a password"
          registration={register("password")}
          error={errors.password}
        />

        <FormField
          label="Confirm Password"
          type="password"
          placeholder="Confirm your password"
          registration={register("confirmPassword")}
          error={errors.confirmPassword}
        />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating Account..." : "Register"}
        </button>

        <p>
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;