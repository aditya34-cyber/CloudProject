import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-5xl font-bold tracking-tight">CollabFlow</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-600">
        Cloud-native team collaboration — workspaces, tasks, comments, notifications, and analytics.
      </p>
      <div className="mt-8 rounded-3xl bg-white p-8 shadow-lg ring-1 ring-slate-200">
        <p className="text-slate-700">
          This frontend currently launches authentication first. After signing in, you will be
          redirected to a simple dashboard page.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/login" className="rounded-md bg-slate-900 px-4 py-2 text-white text-center">
            Sign in
          </Link>
          <Link href="/signup" className="rounded-md border border-slate-300 px-4 py-2 text-center">
            Create account
          </Link>
        </div>
      </div>
    </main>
  );
}
