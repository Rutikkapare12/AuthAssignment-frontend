"use client";

import { useState } from "react";
import { loginUser } from "@/lib/auth";
import { useRouter } from "next/navigation";
import AuthCard from "@/components/AuthCard";
import InputField from "@/components/InputField";
import AuthButton from "@/components/AuthButton";
import AuthFooter from "@/components/AuthFooter";

type FormErrors = {
  email?: string[];
  password?: string[];
};

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setErrors({});
    setLoading(true);
    try {
      const res = await loginUser(form);
      localStorage.setItem("token", res.data.token);
      router.push("/dashboard");
    } catch (err: any) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {});
      } else {
        alert(err.response?.data?.message || "Login failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard>
      <h2 className="text-xl mb-4">Login</h2>

      <InputField
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        error={errors.email?.[0]}
      />

      <InputField
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        error={errors.password?.[0]}
      />

      <AuthButton loading={loading} label="Login" onClick={handleSubmit} />

      <AuthFooter
        text="Don’t have an account?"
        linkText="Register"
        href="/register"
      />
    </AuthCard>
  );
}
