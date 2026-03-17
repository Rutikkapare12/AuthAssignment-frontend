"use client";

import { useEffect, useState } from "react";
import { getUser, logoutUser } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  type User = {
    name: string;
    email: string;
  };

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
      return;
    }

    getUser()
      .then((res) => setUser(res.data))
      .catch(() => {
        localStorage.removeItem("token");
        router.replace("/login");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (e) {
      // ignore API failure, still logout locally
    } finally {
      localStorage.removeItem("token");
      router.replace("/login");
    }
  };

  // 🔄 Loading UI
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500 text-lg">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">Dashboard</h1>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>

        {/* User Info */}
        <div className="space-y-4">
          <div className="p-4 border rounded-lg">
            <p className="text-gray-500 text-sm">Name</p>
            <p className="text-lg font-medium">{user?.name}</p>
          </div>

          <div className="p-4 border rounded-lg">
            <p className="text-gray-500 text-sm">Email</p>
            <p className="text-lg font-medium">{user?.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
