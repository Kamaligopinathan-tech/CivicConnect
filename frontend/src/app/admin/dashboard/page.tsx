
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface Complaint {
  id: number;
  title: string;
  category: string;
  userName: string;
  status: string;
  location: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchComplaints() {
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("role");

      if (!token || role !== "ADMIN") {
        window.location.href = "/login";
        return;
      }

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/complaints/all`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to load complaints.");
        }

        setComplaints(data);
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

    fetchComplaints();
  }, []);

  const stats = [
    {
      title: "Total Reports",
      value: complaints.length,
      icon: "📋",
    },
    {
      title: "Pending",
      value: complaints.filter((c) => c.status === "PENDING").length,
      icon: "⏳",
    },
    {
      title: "In Progress",
      value: complaints.filter((c) => c.status === "IN_PROGRESS").length,
      icon: "🔄",
    },
    {
      title: "Resolved",
      value: complaints.filter((c) => c.status === "RESOLVED").length,
      icon: "✅",
    },
  ];

  const recentReports = [...complaints]
    .reverse()
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-[#080812] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5">
        <Link href="/" className="text-2xl font-bold">
          Civic<span className="text-violet-400">Connect.</span>
        </Link>

        <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-300">
          ADMIN PANEL
        </span>
      </nav>

      <div className="mx-auto max-w-7xl px-6 py-12">
        <div>
          <p className="text-sm font-semibold tracking-widest text-violet-400">
            ADMINISTRATION
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Admin Dashboard
          </h1>

          <p className="mt-3 text-gray-400">
            Monitor community complaints and manage public issues.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
            >
              <div className="flex justify-between">
                <p className="text-sm text-gray-400">{stat.title}</p>
                <span className="text-2xl">{stat.icon}</span>
              </div>

              <p className="mt-5 text-3xl font-bold">
                {loading ? "..." : stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Recent Complaints</h2>
            <p className="mt-2 text-sm text-gray-400">
              Review and monitor submitted reports.
            </p>
          </div>

          <Link
            href="/admin/complaints"
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold hover:bg-violet-500"
          >
            Manage All Complaints →
          </Link>
        </div>

        <div className="mt-6 space-y-4">
          {loading ? (
            <p className="text-center text-gray-400">
              Loading complaints...
            </p>
          ) : error ? (
            <p className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-400">
              {error}
            </p>
          ) : recentReports.length === 0 ? (
            <p className="rounded-xl border border-white/10 bg-white/[0.04] p-8 text-center text-gray-400">
              No complaints have been submitted yet.
            </p>
          ) : (
            recentReports.map((report) => (
              <div
                key={report.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <div>
                  <p className="text-xs font-semibold text-violet-400">
                    {report.category}
                  </p>

                  <h3 className="mt-2 font-semibold">
                    {report.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Submitted by {report.userName}
                  </p>
                </div>

                <span
                  className={`rounded-full px-4 py-2 text-xs font-semibold ${
                    report.status === "RESOLVED"
                      ? "bg-green-500/10 text-green-400"
                      : report.status === "IN_PROGRESS"
                      ? "bg-blue-500/10 text-blue-400"
                      : "bg-yellow-500/10 text-yellow-400"
                  }`}
                >
                  {report.status.replace("_", " ")}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
