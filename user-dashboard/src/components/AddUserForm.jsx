import React from "react";
import { useForm } from "react-hook-form";

export default function AddUserForm({ onAdd }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { name: "", email: "", username: "" },
  });

  async function onSubmit(values) {
    try {
      await onAdd(values);
      reset();
    } catch (err) {
      console.error("Failed to add user", err);
      alert("Failed to add user");
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>
      <h3>Add User</h3>

      <label>
        Name
        <input {...register("name", { required: "Name is required" })} />
        {errors.name && <small className="err">{errors.name.message}</small>}
      </label>

      <label>
        Email
        <input
          {...register("email", {
            required: "Email required",
            pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
          })}
        />
        {errors.email && <small className="err">{errors.email.message}</small>}
      </label>

      <label>
        Username
        <input {...register("username", { required: "Username is required" })} />
        {errors.username && <small className="err">{errors.username.message}</small>}
      </label>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Adding..." : "Add User"}
      </button>
    </form>
  );
}
