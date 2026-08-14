import {
  Phone,
  User,
  Plus,
  Pencil,
  Trash2,
  ShieldCheck,
} from "lucide-react";

import { useEffect, useState } from "react";

export default function EmergencyContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    relation: "",
    status: "Primary",
  });

  // GET contacts
  const fetchContacts = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/contacts"
      );

      const data = await response.json();

      setContacts(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Form input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Open Add form
  const handleAddClick = () => {
    setEditingId(null);

    setFormData({
      name: "",
      phone: "",
      relation: "",
      status: "Primary",
    });

    setShowForm(true);
  };

  // Open Edit form
  const handleEditClick = (contact) => {
    setEditingId(contact._id);

    setFormData({
      name: contact.name,
      phone: contact.phone,
      relation: contact.relation,
      status: contact.status,
    });

    setShowForm(true);
  };

  // Add OR Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let url = "http://localhost:5000/api/contacts";
      let method = "POST";

      // Edit existing contact
      if (editingId) {
        url = `http://localhost:5000/api/contacts/${editingId}`;
        method = "PUT";
      }

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Something went wrong"
        );
      }

      alert(
        editingId
          ? "Contact updated successfully!"
          : "Contact added successfully!"
      );

      setShowForm(false);
      setEditingId(null);

      setFormData({
        name: "",
        phone: "",
        relation: "",
        status: "Primary",
      });

      fetchContacts();

    } catch (error) {
      console.error("Error saving contact:", error);
      alert("Failed to save contact");
    }
  };

  // Delete contact
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this contact?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/contacts/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to delete contact"
        );
      }

      alert("Contact deleted successfully!");

      fetchContacts();

    } catch (error) {
      console.error("Error deleting contact:", error);
      alert("Failed to delete contact");
    }
  };

  return (
    <div className="space-y-8">

      {/* Page Header */}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Emergency Contacts
        </h1>

        <p className="text-gray-500 mt-2">
          Manage the contacts that receive SMS alerts and emergency calls.
        </p>
      </div>

      {/* Hero */}

      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl text-white p-8 shadow-lg">

        <div className="flex justify-between items-center flex-wrap gap-6">

          <div>

            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck />

              <span className="uppercase tracking-wider">
                Emergency Contact System
              </span>
            </div>

            <h1 className="text-4xl font-bold">
              {contacts.length} Registered Contacts
            </h1>

            <p className="mt-3 text-blue-100">
              These contacts automatically receive SMS alerts and
              voice calls whenever a fire is detected.
            </p>

          </div>

          <button
            onClick={handleAddClick}
            className="bg-white text-blue-700 px-5 py-3 rounded-xl font-semibold hover:bg-blue-50 transition flex items-center gap-2"
          >
            <Plus size={18} />
            Add Contact
          </button>

        </div>

      </section>

      {/* Add / Edit Form */}

      {showForm && (
        <section className="bg-white rounded-2xl shadow-sm p-6">

          <h2 className="text-xl font-semibold mb-5">
            {editingId
              ? "Edit Emergency Contact"
              : "Add Emergency Contact"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >

            {/* Name */}

            <div>
              <label className="block text-sm font-medium mb-2">
                Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Fire Department"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Phone */}

            <div>
              <label className="block text-sm font-medium mb-2">
                Phone
              </label>

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 101"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Relation */}

            <div>
              <label className="block text-sm font-medium mb-2">
                Type
              </label>

              <input
                type="text"
                name="relation"
                value={formData.relation}
                onChange={handleChange}
                placeholder="Emergency Service"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Status */}

            <div>
              <label className="block text-sm font-medium mb-2">
                Priority
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Primary">Primary</option>
                <option value="Secondary">Secondary</option>
              </select>
            </div>

            {/* Buttons */}

            <div className="md:col-span-2 flex gap-3">

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
              >
                {editingId
                  ? "Update Contact"
                  : "Save Contact"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                }}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold"
              >
                Cancel
              </button>

            </div>

          </form>

        </section>
      )}

      {/* Contacts Table */}

      <section className="bg-white rounded-2xl shadow-sm overflow-hidden">

        {loading ? (
          <div className="p-8 text-center text-gray-500">
            Loading emergency contacts...
          </div>
        ) : contacts.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No emergency contacts found.
          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-50">

                <tr>

                  <th className="text-left px-6 py-4">
                    Name
                  </th>

                  <th className="text-left px-6 py-4">
                    Phone
                  </th>

                  <th className="text-left px-6 py-4">
                    Type
                  </th>

                  <th className="text-left px-6 py-4">
                    Priority
                  </th>

                  <th className="text-center px-6 py-4">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {contacts.map((contact) => (

                  <tr
                    key={contact._id}
                    className="border-t hover:bg-gray-50"
                  >

                    {/* Name */}

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">

                          <User
                            className="text-blue-600"
                            size={18}
                          />

                        </div>

                        <span className="font-medium">
                          {contact.name}
                        </span>

                      </div>

                    </td>

                    {/* Phone */}

                    <td className="px-6 py-5">

                      <a
                        href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                        className="flex items-center gap-2 text-blue-600 hover:underline"
                      >
                        <Phone size={16} />
                        {contact.phone}
                      </a>

                    </td>

                    {/* Type */}

                    <td className="px-6 py-5">
                      {contact.relation}
                    </td>

                    {/* Priority */}

                    <td className="px-6 py-5">

                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          contact.status === "Primary"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {contact.status}
                      </span>

                    </td>

                    {/* Actions */}

                    <td className="px-6 py-5">

                      <div className="flex justify-center gap-3">

                        {/* Edit */}

                        <button
                          onClick={() =>
                            handleEditClick(contact)
                          }
                          className="bg-blue-100 p-2 rounded-lg hover:bg-blue-200"
                          title="Edit Contact"
                        >
                          <Pencil
                            size={18}
                            className="text-blue-600"
                          />
                        </button>

                        {/* Delete */}

                        <button
                          onClick={() =>
                            handleDelete(contact._id)
                          }
                          className="bg-red-100 p-2 rounded-lg hover:bg-red-200"
                          title="Delete Contact"
                        >
                          <Trash2
                            size={18}
                            className="text-red-600"
                          />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>
        )}

      </section>

    </div>
  );
}