import { useForm } from "react-hook-form";
import { useState } from "react";
import { registerUser } from "../../api/auth.api";
import { FormField, TextInput } from "./FormField";
import SubmitButton from "./SubmitButton";
import ErrorAlert from "./ErrorAlert";

export default function SignupForm({ navigate }) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const onSubmit = async (data) => {
    setIsLoading(true);
    setServerError("");
    try {
      const response = await registerUser(data);
      localStorage.setItem("token", response.token);
      navigate("/complete-profile", { replace: true });
    } catch (err) {
      setServerError(err?.response?.data?.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3.5">
      {serverError && <ErrorAlert message={serverError} />}

      <FormField label="Full name" htmlFor="signup-name" error={errors.name}>
        {({ fieldId, errorId }) => (
          <TextInput
            id={fieldId}
            errorId={errorId}
            type="text"
            autoComplete="name"
            autoFocus
            placeholder="Alex Morgan"
            hasError={!!errors.name}
            {...register("name", { required: "Name is required." })}
          />
        )}
      </FormField>

      <FormField
        label="Email address"
        htmlFor="signup-email"
        error={errors.email}
      >
        {({ fieldId, errorId }) => (
          <TextInput
            id={fieldId}
            errorId={errorId}
            type="email"
            autoComplete="email"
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
        htmlFor="signup-password"
        error={errors.password}
      >
        {({ fieldId, errorId }) => (
          <TextInput
            id={fieldId}
            errorId={errorId}
            type="password"
            autoComplete="new-password"
            placeholder="Min. 8 characters"
            hasError={!!errors.password}
            {...register("password", {
              required: "Password is required.",
              minLength: { value: 8, message: "At least 8 characters." },
            })}
          />
        )}
      </FormField>

      <FormField
        label="Confirm password"
        htmlFor="signup-confirm"
        error={errors.confirm}
      >
        {({ fieldId, errorId }) => (
          <TextInput
            id={fieldId}
            errorId={errorId}
            type="password"
            autoComplete="new-password"
            placeholder="Re-enter password"
            hasError={!!errors.confirm}
            {...register("confirm", {
              required: "Please confirm your password.",
              validate: (val) =>
                val === watch("password") || "Passwords don't match.",
            })}
          />
        )}
      </FormField>

      <div className="pt-1">
        <SubmitButton
          isLoading={isLoading}
          label="Create free account"
          loadingLabel="Creating account…"
        />
      </div>
    </form>
  );
}
