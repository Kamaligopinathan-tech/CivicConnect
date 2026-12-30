
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Complaint = {
  id: number;
  title: string;
  category: string;
  location: string;
  status: string;
  createdAt?: string;
};

export default function DashboardPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("role");

        if (!token || role !== "USER") {
          window.location.href = "/login";
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/complaints/my`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.status === 401 || response.status === 403) {
          localStorage.clear();
          window.location.href = "/login";
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to load complaints.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid complaint data received.");
        }

        setComplaints(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  const stats = [
    {
      label: "Total Complaints",
      value: complaints.length,
      icon: "📋",
    },
    {
      label: "Pending",
      value: complaints.filter((c) => c.status === "PENDING").length,
      icon: "⏳",
    },
    {
      label: "In Progress",
      value: complaints.filter((c) => c.status === "IN_PROGRESS").length,
      icon: "🔄",
    },
    {
      label: "Resolved",
      value: complaints.filter((c) => c.status === "RESOLVED").length,
      icon: "✅",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <main className="min-h-screen bg-[#080812] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5">
        <Link href="/" className="text-2xl font-bold">
          Civic<span className="text-violet-400">Connect.</span>
        </Link>

        <button
          onClick={handleLogout}
          className="text-sm text-gray-400 hover:text-white"
        >
          Logout
        </button>
      </nav>

      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-10">
          <p className="text-sm text-violet-400">USER DASHBOARD</p>
          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Welcome Back!
          </h1>
          <p className="mt-3 text-gray-400">
            Manage your complaints and track your community impact.
          </p>
        </div>

        {loading ? (
          <p className="text-violet-300">Loading your dashboard...</p>
        ) : error ? (
          <p className="text-red-400">{error}</p>
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
                >
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-400">
                      {stat.label}
                    </span>
                    <span className="text-2xl">{stat.icon}</span>
                  </div>
                  <p className="mt-5 text-3xl font-bold">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-950/50 to-[#11101f] p-8">
                <span className="text-4xl">📢</span>
                <h2 className="mt-5 text-2xl font-bold">Report an Issue</h2>
                <p className="mt-3 leading-7 text-gray-400">
                  Found a public problem? Report it and help improve your community.
                </p>
                <Link
                  href="/complaints/new"
                  className="mt-7 inline-block rounded-xl bg-violet-600 px-6 py-3 font-semibold hover:bg-violet-500"
                >
                  Submit Complaint →
                </Link>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8">
                <span className="text-4xl">📊</span>
                <h2 className="mt-5 text-2xl font-bold">My Complaints</h2>
                <p className="mt-3 leading-7 text-gray-400">
                  View your submitted complaints and check their latest status.
                </p>
                <Link
                  href="/complaints"
                  className="mt-7 inline-block rounded-xl border border-white/15 px-6 py-3 font-semibold hover:bg-white/10"
                >
                  View Complaints →
                </Link>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h2 className="text-xl font-bold">Recent Activity</h2>

              {complaints.length === 0 ? (
                <p className="mt-3 text-sm text-gray-400">
                  You haven't submitted any complaints yet.
                </p>
              ) : (
                <div className="mt-5 space-y-4">
                  {[...complaints].reverse().slice(0, 3).map((complaint) => (
                    <div
                      key={complaint.id}
                      className="rounded-xl border border-white/10 p-4"
                    >
                      <h3 className="font-semibold">{complaint.title}</h3>
                      <p className="mt-1 text-sm text-gray-400">
                        {complaint.category} · {complaint.location}
                      </p>
                      <p className="mt-2 text-sm text-violet-300">
                        {complaint.status.replace("_", " ")}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
