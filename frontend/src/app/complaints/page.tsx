
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface Complaint {
  id: number;
  title: string;
  category: string;
  location: string;
  status: string;
  createdAt: string;
}

const statusStyle: Record<string, string> = {
  PENDING: "bg-yellow-500/10 text-yellow-400",
  IN_PROGRESS: "bg-blue-500/10 text-blue-400",
  RESOLVED: "bg-green-500/10 text-green-400",
};

export default function MyComplaintsPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchComplaints() {
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("role");

      if (!token) {
        window.location.replace("/login");
        return;
      }

      if (role !== "USER") {
        window.location.replace(
          role === "ADMIN" ? "/admin/dashboard" : "/login"
        );
        return;
      }

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/complaints/my`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (response.status === 401 || response.status === 403) {
          localStorage.clear();
          window.location.replace("/login");
          return;
        }

        if (!response.ok) {
          throw new Error(data.error || "Unable to load complaints.");
        }

        if (!Array.isArray(data)) {
          throw new Error("Invalid complaint data received.");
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

  return (
    <main className="min-h-screen bg-[#080812] px-5 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/dashboard"
          className="text-sm text-gray-400 hover:text-violet-400"
        >
          ← Back to Dashboard
        </Link>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-sm font-semibold tracking-widest text-violet-400">
              COMPLAINT MANAGEMENT
            </p>
            <h1 className="mt-3 text-3xl font-bold md:text-4xl">
              My Complaints
            </h1>
            <p className="mt-3 text-gray-400">
              Track your reports and stay updated on their progress.
            </p>
          </div>

          <Link
            href="/complaints/new"
            className="rounded-xl bg-violet-600 px-5 py-3 font-semibold hover:bg-violet-500"
          >
            + New Complaint
          </Link>
        </div>

        <div className="mt-10 space-y-5">
          {loading ? (
            <p className="text-center text-gray-400">
              Loading your complaints...
            </p>
          ) : error ? (
            <p className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-400">
              {error}
            </p>
          ) : complaints.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-10 text-center">
              <h2 className="text-xl font-semibold">
                No complaints yet
              </h2>
              <p className="mt-3 text-gray-400">
                Submit your first complaint to get started.
              </p>
            </div>
          ) : (
            complaints.map((complaint) => (
              <div
                key={complaint.id}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-violet-500/40"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-violet-400">
                      {complaint.category}
                    </p>

                    <h2 className="mt-2 text-xl font-semibold">
                      {complaint.title}
                    </h2>

                    <p className="mt-3 text-sm text-gray-400">
                      📍 {complaint.location}
                    </p>

                    <p className="mt-2 text-xs text-gray-500">
                      Submitted:{" "}
                      {complaint.createdAt
                        ? new Date(complaint.createdAt).toLocaleDateString(
                            "en-IN"
                          )
                        : "Date unavailable"}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-4 py-2 text-xs font-semibold ${
                      statusStyle[complaint.status] ||
                      "bg-gray-500/10 text-gray-400"
                    }`}
                  >
                    {complaint.status.replace("_", " ")}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
