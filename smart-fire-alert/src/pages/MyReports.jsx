import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { CURRENT_USER } from "../utils/currentUser";

function MyReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/reports")
      .then((response) => response.json())
      .then((data) => {
        // Show only reports submitted by the current user
        const myReports = data.filter(
          (report) => report.reportedBy === CURRENT_USER
        );
        setReports(myReports);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching reports:", error);
        setLoading(false);
      });
  }, []);

  const statusColor = {
    Pending: "bg-yellow-100 text-yellow-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Resolved: "bg-green-100 text-green-700",
  };

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-2">
        📄 My Reports
      </h1>

      <p className="text-gray-500 mb-8">
        Track all your submitted emergency reports.
      </p>

      {loading ? (
        <div className="bg-white rounded-xl p-8 text-center">
          Loading your reports...
        </div>
      ) : reports.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center text-gray-500">
          You have not submitted any emergency reports yet.
        </div>
      ) : (
        <div className="overflow-x-auto">

          <table className="w-full border-collapse bg-white">

            <thead className="bg-red-600 text-white">

              <tr>
                <th className="p-4 text-left">Report ID</th>
                <th className="p-4 text-left">Type</th>
                <th className="p-4 text-left">Location</th>
                <th className="p-4 text-left">Description</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-center">Action</th>
              </tr>

            </thead>

            <tbody>

              {reports.map((report) => {

                const date = new Date(report.createdAt);

                return (
                  <tr
                    key={report._id}
                    className="border-b hover:bg-gray-50"
                  >

                    {/* Report ID */}

                    <td className="p-4 font-medium">
                      {report._id.slice(-6).toUpperCase()}
                    </td>

                    {/* Type */}

                    <td className="p-4">
                      {report.emergencyType}
                    </td>

                    {/* Location */}

                    <td className="p-4">
                      {report.location}
                    </td>

                    {/* Description */}

                    <td className="p-4">
                      {report.description}
                    </td>

                    {/* Status */}

                    <td className="p-4">

                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          statusColor[report.status] ||
                          "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {report.status}
                      </span>

                    </td>

                    {/* Date */}

                    <td className="p-4">
                      {date.toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      })}
                    </td>

                    {/* Action */}

                    <td className="p-4 text-center">

                      <button
                        onClick={() =>
                          alert(
                            `Report Details:\n\nType: ${report.emergencyType}\nLocation: ${report.location}\nDescription: ${report.description}\nStatus: ${report.status}`
                          )
                        }
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg"
                      >
                        <Eye size={18} />
                      </button>

                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}

export default MyReports;