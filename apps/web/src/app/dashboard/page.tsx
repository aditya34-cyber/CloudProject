"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/store/auth";

export default function DashboardPage() {
  const router = useRouter();
  const accessToken = useAuth((state) => state.accessToken);
  const user = useAuth((state) => state.user);
  const clearAuth = useAuth((state) => state.clear);

  const handleLogout = () => {
    clearAuth();
    router.push("/");
  };

  if (!accessToken) {
    return (
      <main className="mx-auto max-w-xl px-6 py-20">
        <div className="rounded-3xl bg-white p-8 shadow-lg ring-1 ring-slate-200">
          <h1 className="text-3xl font-semibold">Dashboard</h1>
          <p className="mt-4 text-slate-600">
            You are not signed in. Please{' '}
            <Link href="/login" className="font-medium text-slate-900 underline">
              sign in
            </Link>{' '}
            or{' '}
            <Link href="/signup" className="font-medium text-slate-900 underline">
              create an account
            </Link>.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <div className="rounded-3xl bg-white p-8 shadow-lg ring-1 ring-slate-200">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold">Welcome back</h1>
            <p className="mt-2 text-slate-600">
              You are signed in as {user?.name ?? user?.email ?? "your user"}.
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-md bg-slate-900 px-4 py-2 text-white"
          >
            Sign out
          </button>
        </div>

        <div className="mt-8 space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-semibold">Dashboard overview</h2>
            <p className="mt-2 text-slate-600">
              This page is the next step after authentication. The core workspace and task
              management views are not yet implemented in this frontend.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 p-6">
              <p className="text-sm text-slate-500">Signed in as</p>
              <p className="mt-2 text-lg font-medium text-slate-900">{user?.email}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-6">
              <p className="text-sm text-slate-500">User role</p>
              <p className="mt-2 text-lg font-medium text-slate-900">{user?.role ?? "Member"}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
