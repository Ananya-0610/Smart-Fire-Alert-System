import { useEffect, useState } from "react";
import {
  Bell,
  Phone,
  Shield,
  Save,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";

export default function Settings() {
  const [settings, setSettings] = useState({
    smsAlerts: true,
    voiceCalls: true,
    twoFactorAuth: false,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/settings")
      .then((response) => response.json())
      .then((data) => {
        setSettings({
          smsAlerts: data.smsAlerts,
          voiceCalls: data.voiceCalls,
          twoFactorAuth: data.twoFactorAuth,
        });
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching settings:", error);
        setLoading(false);
      });
  }, []);

  const handleToggle = (key) => {
    setSettings({
      ...settings,
      [key]: !settings[key],
    });
  };

  const handleSave = async () => {
    setSaving(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/settings",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(settings),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save settings");
      }

      alert("Settings saved successfully!");
    } catch (error) {
      console.error("Error saving settings:", error);
      alert("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <PageHeader
          title="Settings"
          description="Configure system behaviour and notifications."
        />
        <div className="bg-white rounded-2xl shadow-sm p-8 text-center text-gray-500">
          Loading settings...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      <PageHeader
        title="Settings"
        description="Configure system behaviour and notifications."
      />

      <div className="bg-white rounded-2xl shadow-sm p-8 space-y-8">

        <div>

          <h2 className="text-xl font-bold mb-4">
            Notification Settings
          </h2>

          <div className="space-y-4">

            <label className="flex justify-between cursor-pointer">

              <span className="flex items-center gap-2">

                <Bell />

                Enable SMS Alerts

              </span>

              <input
                type="checkbox"
                checked={settings.smsAlerts}
                onChange={() => handleToggle("smsAlerts")}
              />

            </label>

            <label className="flex justify-between cursor-pointer">

              <span className="flex items-center gap-2">

                <Phone />

                Enable Voice Calls

              </span>

              <input
                type="checkbox"
                checked={settings.voiceCalls}
                onChange={() => handleToggle("voiceCalls")}
              />

            </label>

          </div>

        </div>

        <hr />

        <div>

          <h2 className="text-xl font-bold mb-4">
            Security
          </h2>

          <label className="flex justify-between cursor-pointer">

            <span className="flex items-center gap-2">

              <Shield />

              Two Factor Authentication

            </span>

            <input
              type="checkbox"
              checked={settings.twoFactorAuth}
              onChange={() => handleToggle("twoFactorAuth")}
            />

          </label>

        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-3 rounded-xl flex items-center gap-2"
        >

          <Save />

          {saving ? "Saving..." : "Save Settings"}

        </button>

      </div>

    </div>
  );
}