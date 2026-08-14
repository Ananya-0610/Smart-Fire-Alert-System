import { useState } from "react";
import { CURRENT_USER } from "../utils/currentUser";
function EmergencyReport() {
  const [formData, setFormData] = useState({
    emergencyType: "",
    building: "",
    floor: "",
    room: "",
    priority: "",
    description: "",
    image: null,
  });

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  // Submit emergency report to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const reportData = {
        emergencyType: formData.emergencyType,
        location: `${formData.building} - Floor ${formData.floor} - Room ${formData.room}`,
        priority: formData.priority,
        description: formData.description,
        reportedBy: CURRENT_USER,
        status: "Pending",
      };

      const response = await fetch(
        "http://localhost:5000/api/reports",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(reportData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to submit report"
        );
      }

      console.log("Report created:", data);

      alert("Emergency Report Submitted Successfully!");

      handleReset();
    } catch (error) {
      console.error("Error submitting report:", error);

      alert("Failed to submit emergency report");
    }
  };

  // Reset form
  const handleReset = () => {
    setFormData({
      emergencyType: "",
      building: "",
      floor: "",
      room: "",
      priority: "",
      description: "",
      image: null,
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-8">

        {/* Header */}

        <h1 className="text-3xl font-bold text-red-600 mb-2">
          🚨 Emergency Report
        </h1>

        <p className="text-gray-500 mb-8">
          Report an emergency immediately.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* Main Fields */}

          <div className="grid md:grid-cols-2 gap-6">

            {/* Emergency Type */}

            <div>
              <label className="font-semibold">
                Emergency Type
              </label>

              <select
                name="emergencyType"
                value={formData.emergencyType}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 mt-2"
                required
              >
                <option value="">
                  Select
                </option>

                <option value="Fire">
                  🔥 Fire
                </option>

                <option value="Smoke">
                  💨 Smoke
                </option>

                <option value="Electrical Fault">
                  ⚡ Electrical Fault
                </option>

                <option value="Gas Leak">
                  ⛽ Gas Leak
                </option>

                <option value="Medical Emergency">
                  🩺 Medical Emergency
                </option>

                <option value="Blocked Exit">
                  🚪 Blocked Exit
                </option>

              </select>
            </div>

            {/* Building */}

            <div>
              <label className="font-semibold">
                Building
              </label>

              <input
                type="text"
                name="building"
                placeholder="Building Name"
                value={formData.building}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 mt-2"
                required
              />
            </div>

            {/* Floor */}

            <div>
              <label className="font-semibold">
                Floor
              </label>

              <input
                type="text"
                name="floor"
                placeholder="Floor Number"
                value={formData.floor}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 mt-2"
                required
              />
            </div>

            {/* Room */}

            <div>
              <label className="font-semibold">
                Room Number
              </label>

              <input
                type="text"
                name="room"
                placeholder="Room No."
                value={formData.room}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 mt-2"
                required
              />
            </div>

            {/* Priority */}

            <div>
              <label className="font-semibold">
                Priority
              </label>

              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 mt-2"
                required
              >
                <option value="">
                  Select
                </option>

                <option value="Low">
                  🟢 Low
                </option>

                <option value="Medium">
                  🟡 Medium
                </option>

                <option value="High">
                  🟠 High
                </option>

                <option value="Critical">
                  🔴 Critical
                </option>

              </select>
            </div>

            {/* Image */}

            <div>
              <label className="font-semibold">
                Upload Image
              </label>

              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className="w-full mt-3"
              />
            </div>

          </div>

          {/* Description */}

          <div>

            <label className="font-semibold">
              Description
            </label>

            <textarea
              rows="5"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the emergency..."
              className="w-full border rounded-lg p-3 mt-2"
              required
            />

          </div>

          {/* Current Information */}

          <div className="bg-gray-100 rounded-lg p-4">

            <h3 className="font-semibold mb-2">
              Current Information
            </h3>

            <p>
              📅 Date :{" "}
              {new Date().toLocaleDateString()}
            </p>

            <p>
              🕒 Time :{" "}
              {new Date().toLocaleTimeString()}
            </p>

            <p>
              📍 Location : Auto Detect (Future Feature)
            </p>

          </div>

          {/* Buttons */}

          <div className="flex justify-end gap-4">

            <button
              type="button"
              onClick={handleReset}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg"
            >
              Reset
            </button>

            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg"
            >
              🚨 Submit Report
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EmergencyReport;