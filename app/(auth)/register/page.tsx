"use client";

import { useState } from "react";
import { registerUser } from "@/lib/auth";
import { useRouter } from "next/navigation";
import InputField from "@/components/InputField";
import AuthButton from "@/components/AuthButton";
import AuthCard from "@/components/AuthCard";
import AuthFooter from "@/components/AuthFooter";

type FormErrors = {
  name?: string[];
  email?: string[];
  password?: string[];
};

export default function Register() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setErrors({});
    setLoading(true);

    try {
      const res = await registerUser(form);

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      router.push("/dashboard");
    } catch (err: any) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {});
      } else {
        alert(err.response?.data?.message || "Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard>
      <h2 className="text-xl mb-4">Register</h2>

      <InputField
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        error={errors.name?.[0]}
      />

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

      <AuthButton loading={loading} label="Register" onClick={handleSubmit} />

      <AuthFooter
        text="Already have an account?"
        linkText="Login"
        href="/login"
      />
    </AuthCard>
  );
}
