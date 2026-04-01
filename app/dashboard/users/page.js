"use client";

import { useEffect, useState } from "react";

const permissionOptions = ["create_project", "delete_project", "create_blog", "delete_blog"];

export default function DashboardUsersPage() {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    permissions: [],
  });

  const loadUsers = async () => {
    const response = await fetch("/api/users");
    const data = await response.json();
    setUsers(data.users || []);
    if (!response.ok) {
      setMessage(data.message || "Cannot load users.");
    }
  };

  useEffect(() => {
    const init = async () => {
      await loadUsers();
    };

    init();
  }, []);

  const togglePermission = (permission) => {
    if (formData.permissions.includes(permission)) {
      setFormData({
        ...formData,
        permissions: formData.permissions.filter((item) => item !== permission),
      });
    } else {
      setFormData({ ...formData, permissions: [...formData.permissions, permission] });
    }
  };

  const createUser = async (event) => {
    event.preventDefault();
    setMessage("");

    const response = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await response.json();
    setMessage(data.message || "Done.");

    if (response.ok) {
      setFormData({ name: "", email: "", password: "", role: "user", permissions: [] });
      loadUsers();
    }
  };

  const deleteUser = async (userId, name) => {
    const confirmed = window.confirm(`Delete user ${name}?`);
    if (!confirmed) return;

    setMessage("");

    const response = await fetch("/api/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    });

    const data = await response.json();
    setMessage(data.message || "Done.");

    if (response.ok) {
      loadUsers();
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={createUser} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h1 className="text-xl font-semibold text-slate-800">Create User</h1>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <input
            placeholder="Name"
            value={formData.name}
            onChange={(event) => setFormData({ ...formData, name: event.target.value })}
            className="rounded-lg border border-slate-300 px-4 py-2"
          />
          <input
            placeholder="Email"
            value={formData.email}
            onChange={(event) => setFormData({ ...formData, email: event.target.value })}
            className="rounded-lg border border-slate-300 px-4 py-2"
          />
          <input
            placeholder="Password"
            type="password"
            value={formData.password}
            onChange={(event) => setFormData({ ...formData, password: event.target.value })}
            className="rounded-lg border border-slate-300 px-4 py-2"
          />
          <select
            value={formData.role}
            onChange={(event) => setFormData({ ...formData, role: event.target.value })}
            className="rounded-lg border border-slate-300 px-4 py-2"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          {permissionOptions.map((permission) => (
            <label key={permission} className="flex items-center gap-2 rounded border border-slate-200 px-3 py-2">
              <input
                type="checkbox"
                checked={formData.permissions.includes(permission)}
                onChange={() => togglePermission(permission)}
              />
              <span className="text-sm text-slate-700">{permission}</span>
            </label>
          ))}
        </div>

        <button className="mt-4 rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700">Create User</button>
        {message && <p className="mt-3 text-sm text-slate-700">{message}</p>}
      </form>

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-lg font-semibold text-slate-800">Existing Users</h2>
        <div className="mt-4 space-y-3">
          {users.map((user) => (
            <div key={user._id} className="rounded-lg border border-slate-200 p-3">
              <p className="font-medium text-slate-800">
                {user.name} - {user.role}
              </p>
              <p className="text-sm text-slate-600">{user.email}</p>
              <p className="text-xs text-slate-500">Permissions: {(user.permissions || []).join(", ") || "none"}</p>
              <button
                onClick={() => deleteUser(user._id, user.name)}
                className="mt-3 rounded-md bg-rose-600 px-3 py-1 text-xs font-medium text-white hover:bg-rose-700"
              >
                Delete User
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
