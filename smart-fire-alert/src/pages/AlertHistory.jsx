import { useEffect, useState } from "react";
import {
  Flame,
  AlertTriangle,
  Clock3,
  Search,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";

const ICONS = {
  Fire: Flame,
  Smoke: AlertTriangle,
  Other: AlertTriangle,
};

export default function AlertHistory() {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Get reports
  const fetchReports = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/reports"
      );

      const data = await response.json();

      setReports(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching reports:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  // Update report status
  const updateStatus = async (id, newStatus) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/reports/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update status"
        );
      }

      // Refresh reports
      fetchReports();

    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update report status");
    }
  };

  // Search
  const filteredReports = reports.filter((report) =>
    `${report.emergencyType} ${report.location} ${report.description} ${report.reportedBy}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">

      <PageHeader
        title="Alert History"
        description="View all historical fire alerts and emergency reports."
      />

      {/* Search */}

      <div className="bg-white rounded-2xl shadow-sm p-5">

        <div className="flex items-center gap-3">
          <Search className="text-gray-400" />

          <input
            type="text"
            placeholder="Search reports..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="outline-none w-full"
          />
        </div>

      </div>

      {/* Reports Table */}

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

        {loading ? (
          <div className="p-8 text-center text-gray-500">
            Loading emergency reports...
          </div>
        ) : filteredReports.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No emergency reports found.
          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-50">

                <tr>

                  <th className="text-left px-6 py-4">
                    Date
                  </th>

                  <th className="text-left px-6 py-4">
                    Time
                  </th>

                  <th className="text-left px-6 py-4">
                    Emergency
                  </th>

                  <th className="text-left px-6 py-4">
                    Location
                  </th>

                  <th className="text-left px-6 py-4">
                    Reported By
                  </th>

                  <th className="text-left px-6 py-4">
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                {filteredReports.map((report) => {

                  const Icon =
                    ICONS[report.emergencyType] ||
                    AlertTriangle;

                  const date = new Date(report.createdAt);

                  return (
                    <tr
                      key={report._id}
                      className="border-t hover:bg-red-50"
                    >

                      {/* Date */}

                      <td className="px-6 py-4">
                        {date.toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>

                      {/* Time */}

                      <td className="px-6 py-4">

                        <div className="flex items-center gap-2">

                          <Clock3 size={15} />

                          {date.toLocaleTimeString("en-IN", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}

                        </div>

                      </td>

                      {/* Emergency */}

                      <td className="px-6 py-4">

                        <div className="flex items-center gap-2">

                          <Icon
                            className="text-red-500"
                            size={18}
                          />

                          {report.emergencyType}

                        </div>

                      </td>

                      {/* Location */}

                      <td className="px-6 py-4">
                        {report.location}
                      </td>

                      {/* Reported By */}

                      <td className="px-6 py-4">
                        {report.reportedBy}
                      </td>

                      {/* Status */}

                      <td className="px-6 py-4">

                        <select
                          value={report.status}
                          onChange={(e) =>
                            updateStatus(
                              report._id,
                              e.target.value
                            )
                          }
                          className={`px-3 py-2 rounded-lg text-sm font-semibold border outline-none ${
                            report.status === "Resolved"
                              ? "bg-green-100 text-green-700 border-green-200"
                              : report.status === "In Progress"
                              ? "bg-blue-100 text-blue-700 border-blue-200"
                              : "bg-yellow-100 text-yellow-700 border-yellow-200"
                          }`}
                        >

                          <option value="Pending">
                            Pending
                          </option>

                          <option value="In Progress">
                            In Progress
                          </option>

                          <option value="Resolved">
                            Resolved
                          </option>

                        </select>

                      </td>

                    </tr>
                  );
                })}

              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>
  );
}