import { useForm } from "react-hook-form";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { loginUser } from "../../api/auth.api";
import { FormField, TextInput } from "./FormField";
import SubmitButton from "./SubmitButton";
import ErrorAlert from "./ErrorAlert";

export default function LoginForm({ navigate }) {
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/dashboard";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const onSubmit = async (data) => {
    setIsLoading(true);
    setServerError("");
    try {
      const response = await loginUser(data);
      localStorage.setItem("token", response.token);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setServerError(
        err?.response?.data?.message || "Invalid email or password.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {serverError && <ErrorAlert message={serverError} />}

      <FormField
        label="Email address"
        htmlFor="login-email"
        error={errors.email}
      >
        {({ fieldId, errorId }) => (
          <TextInput
            id={fieldId}
            errorId={errorId}
            type="email"
            autoComplete="email"
            autoFocus
            placeholder="you@example.com"
            hasError={!!errors.email}
            {...register("email", {
              required: "Email is required.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address.",
              },
            })}
          />
        )}
      </FormField>

      <FormField
        label="Password"
        htmlFor="login-password"
        error={errors.password}
      >
        {({ fieldId, errorId }) => (
          <TextInput
            id={fieldId}
            errorId={errorId}
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            hasError={!!errors.password}
            {...register("password", {
              required: "Password is required.",
              minLength: { value: 6, message: "At least 6 characters." },
            })}
          />
        )}
      </FormField>

      <div className="pt-1">
        <SubmitButton
          isLoading={isLoading}
          label="Sign in to workspace"
          loadingLabel="Signing in…"
        />
      </div>
    </form>
  );
}
