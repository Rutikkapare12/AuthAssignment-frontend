import { ReactNode } from "react";

export default function AuthCard({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-md mx-auto p-6 border rounded-xl shadow">
      {children}
    </div>
  );
}
