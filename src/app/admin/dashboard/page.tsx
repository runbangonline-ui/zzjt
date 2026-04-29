"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}

export default function AdminDashboard() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const res = await fetch("/api/contact");
      if (res.status === 401) {
        router.push("/admin");
        return;
      }
      const data = await res.json();
      setContacts(data.contacts || []);
    } catch {
      console.error("Failed to fetch contacts");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin");
  };

  const updateStatus = async (id: number, status: string) => {
    try {
      await fetch(`/api/contact/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      fetchContacts();
    } catch {
      console.error("Failed to update status");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="font-lora text-xl font-bold text-slate-900">
            ZZJT Admin
          </h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 font-inter text-sm text-slate-600 hover:text-slate-900"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="font-lora text-3xl font-bold text-slate-900 mb-1">
              {contacts.length}
            </div>
            <div className="font-inter text-slate-600 text-sm">
              Total Contacts
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="font-lora text-3xl font-bold text-slate-900 mb-1">
              {contacts.filter((c) => c.status === "new").length}
            </div>
            <div className="font-inter text-slate-600 text-sm">New</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="font-lora text-3xl font-bold text-slate-900 mb-1">
              {contacts.filter((c) => c.status === "replied").length}
            </div>
            <div className="font-inter text-slate-600 text-sm">Replied</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="font-lora text-3xl font-bold text-slate-900 mb-1">
              {contacts.filter((c) => c.status === "closed").length}
            </div>
            <div className="font-inter text-slate-600 text-sm">Closed</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200">
            <h2 className="font-lora text-lg font-semibold text-slate-900">
              Recent Contacts
            </h2>
          </div>

          {isLoading ? (
            <div className="p-8 text-center">
              <p className="font-inter text-slate-600">Loading...</p>
            </div>
          ) : contacts.length === 0 ? (
            <div className="p-8 text-center">
              <p className="font-inter text-slate-600">No contacts yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left font-inter text-xs font-medium text-slate-500 uppercase">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left font-inter text-xs font-medium text-slate-500 uppercase">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left font-inter text-xs font-medium text-slate-500 uppercase">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left font-inter text-xs font-medium text-slate-500 uppercase">
                      Subject
                    </th>
                    <th className="px-6 py-3 text-left font-inter text-xs font-medium text-slate-500 uppercase">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left font-inter text-xs font-medium text-slate-500 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {contacts.map((contact) => (
                    <tr key={contact.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-inter text-sm text-slate-600">
                        {new Date(contact.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 font-inter text-sm text-slate-900">
                        {contact.name}
                      </td>
                      <td className="px-6 py-4 font-inter text-sm text-slate-600">
                        {contact.email}
                      </td>
                      <td className="px-6 py-4 font-inter text-sm text-slate-600">
                        {contact.subject}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-inter rounded-full ${
                            contact.status === "new"
                              ? "bg-blue-100 text-blue-700"
                              : contact.status === "replied"
                              ? "bg-green-100 text-green-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {contact.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={contact.status}
                          onChange={(e) =>
                            updateStatus(contact.id, e.target.value)
                          }
                          className="px-2 py-1 bg-slate-50 border border-slate-200 rounded font-inter text-xs text-slate-600 focus:outline-none"
                        >
                          <option value="new">New</option>
                          <option value="replied">Replied</option>
                          <option value="closed">Closed</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
