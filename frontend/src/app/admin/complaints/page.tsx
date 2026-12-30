
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Complaint {
  id: number;
  title: string;
  description: string;
  category: string;
  location: string;
  status: string;
  userName: string;
  createdAt?: string;
}

const statusStyle: Record<string, string> = {
  PENDING: "bg-yellow-500/10 text-yellow-400",
  IN_PROGRESS: "bg-blue-500/10 text-blue-400",
  RESOLVED: "bg-green-500/10 text-green-400",
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function readResponse(response: Response) {
  const text = await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export default function AdminComplaintsPage() {
  const router = useRouter();

  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  useEffect(() => {
    async function fetchComplaints() {
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("role");

      if (!token || role !== "ADMIN") {
        router.replace("/login");
        return;
      }

      try {
        const response = await fetch(
          `${API_URL}/api/complaints/all`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await readResponse(response);

        if (!response.ok) {
          throw new Error(
            typeof data === "object" && data?.error
              ? data.error
              : `Failed to load complaints. HTTP ${response.status}`
          );
        }

        if (!Array.isArray(data)) {
          throw new Error("Backend did not return a valid complaints list.");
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
  }, [router]);

  async function updateStatus(id: number, status: string) {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
      return;
    }

    setUpdatingId(id);
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/api/complaints/${id}/status?status=${encodeURIComponent(status)}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await readResponse(response);

      if (!response.ok) {
        throw new Error(
          typeof data === "object" && data?.error
            ? data.error
            : `Status update failed. HTTP ${response.status}`
        );
      }

      setComplaints((previous) =>
        previous.map((complaint) =>
          complaint.id === id
            ? { ...complaint, status }
            : complaint
        )
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Status update failed."
      );
    } finally {
      setUpdatingId(null);
    }
  }

  const filteredComplaints = complaints.filter(
    (complaint) =>
      filter === "ALL" || complaint.status === filter
  );

  return (
    <main className="min-h-screen bg-[#080812] px-5 py-10 text-white">
      <div className="mx-auto max-w-7xl">

        <Link
          href="/admin/dashboard"
          className="text-sm text-gray-400 hover:text-violet-400"
        >
          ← Back to Admin Dashboard
        </Link>

        <div className="mt-8">
          <p className="text-sm font-semibold tracking-widest text-violet-400">
            ADMINISTRATION
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Manage Complaints
          </h1>

          <p className="mt-3 text-gray-400">
            Review reports and update their progress.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {["ALL", "PENDING", "IN_PROGRESS", "RESOLVED"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
                filter === item
                  ? "bg-violet-600 text-white"
                  : "border border-white/10 bg-white/[0.04] text-gray-400 hover:text-white"
              }`}
            >
              {item.replace("_", " ")}
            </button>
          ))}
        </div>

        {error && (
          <p className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="mt-8 space-y-5">

          {loading && (
            <p className="rounded-xl border border-white/10 p-8 text-center text-gray-400">
              Loading complaints...
            </p>
          )}

          {!loading && filteredComplaints.map((complaint) => (
            <div
              key={complaint.id}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-5">
                <div>
                  <p className="text-xs font-semibold text-violet-400">
                    #{complaint.id} · {complaint.category}
                  </p>

                  <h2 className="mt-2 text-xl font-semibold">
                    {complaint.title}
                  </h2>

                  <p className="mt-3 text-sm text-gray-400">
                    📍 {complaint.location}
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    Reported by: {complaint.userName}
                  </p>

                  <p className="mt-3 max-w-2xl text-sm text-gray-400">
                    {complaint.description}
                  </p>
                </div>

                <span
                  className={`rounded-full px-4 py-2 text-xs font-semibold ${
                    statusStyle[complaint.status] ||
                    "bg-white/10 text-gray-300"
                  }`}
                >
                  {complaint.status.replace("_", " ")}
                </span>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <label className="mb-2 block text-sm text-gray-400">
                  Update Complaint Status
                </label>

                <select
                  value={complaint.status}
                  disabled={updatingId === complaint.id}
                  onChange={(event) =>
                    updateStatus(complaint.id, event.target.value)
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#11111f] px-4 py-3 text-white outline-none focus:border-violet-500 disabled:opacity-50 sm:max-w-xs"
                >
                  <option value="PENDING">Pending</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="RESOLVED">Resolved</option>
                </select>

                {updatingId === complaint.id && (
                  <p className="mt-2 text-xs text-violet-400">
                    Updating status...
                  </p>
                )}
              </div>
            </div>
          ))}

          {!loading && filteredComplaints.length === 0 && (
            <p className="rounded-xl border border-white/10 p-8 text-center text-gray-400">
              No complaints found in this category.
            </p>
          )}

        </div>

      </div>
    </main>
  );
}
