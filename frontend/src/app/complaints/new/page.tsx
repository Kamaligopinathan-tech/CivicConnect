
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NewComplaintPage() {
  const router = useRouter();

  const [authorized, setAuthorized] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) {
      router.replace("/login");
      return;
    }

    if (role !== "USER") {
      router.replace(
        role === "ADMIN" ? "/admin/dashboard" : "/login"
      );
      return;
    }

    setAuthorized(true);
  }, [router]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "USER") {
      router.replace(
        role === "ADMIN" ? "/admin/dashboard" : "/login"
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/complaints`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title,
            category,
            location,
            description,
          }),
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        localStorage.clear();
        router.replace("/login");
        return;
      }

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to submit complaint."
        );
      }

      alert("Complaint submitted successfully!");
      router.push("/complaints");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  if (!authorized) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080812] text-violet-300">
        Checking access...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080812] px-5 py-10 text-white">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/dashboard"
          className="text-sm text-gray-400 hover:text-violet-400"
        >
          ← Back to Dashboard
        </Link>

        <div className="mb-8 mt-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400">
            Community Reporting
          </p>
          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Report an Issue
          </h1>
          <p className="mt-3 text-gray-400">
            Tell us about a public problem in your area.
            Your report can make a difference.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 md:p-9">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Complaint Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Example: Road damage near my area"
                className="w-full rounded-xl border border-white/10 bg-[#11111f] px-4 py-3 outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Category
              </label>
              <select
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#11111f] px-4 py-3 text-gray-300 outline-none focus:border-violet-500"
              >
                <option value="" disabled>Select a category</option>
                <option value="ROADS">Roads</option>
                <option value="WATER">Water Supply</option>
                <option value="ELECTRICITY">Electricity</option>
                <option value="WASTE">Waste Management</option>
                <option value="SANITATION">Sanitation</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Location
              </label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter area, city or street"
                className="w-full rounded-xl border border-white/10 bg-[#11111f] px-4 py-3 outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Description
              </label>
              <textarea
                required
                rows={5}
                maxLength={2000}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the problem in detail..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#11111f] px-4 py-3 outline-none focus:border-violet-500"
              />
              <p className="mt-2 text-right text-xs text-gray-500">
                {description.length}/2000 characters
              </p>
            </div>

            {error && (
              <p className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-violet-600 py-4 font-semibold transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Submitting..." : "Submit Complaint →"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
