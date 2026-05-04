"use client";

import { useState, useEffect } from "react";
import Button from "@/components/Button";
import FormInput from "@/components/FormInput";

interface Stat {
  _id: string;
  key: string;
  label: string;
  value: number;
  unit?: string;
  icon?: string;
  order: number;
}

export default function StatsManager() {
  const [stats, setStats] = useState<Stat[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingStat, setEditingStat] = useState<Stat | null>(null);

  const [form, setForm] = useState({
    key: "",
    label: "",
    value: 0,
    unit: "",
    icon: "",
    order: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  async function fetchStats() {
    setLoading(true);
    try {
      const res = await fetch("/api/stats");
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (error) {
      console.error("Failed to fetch stats", error);
    }
    setLoading(false);
  }

  function handleEdit(stat: Stat) {
    setEditingStat(stat);
    setForm({
      key: stat.key,
      label: stat.label,
      value: stat.value,
      unit: stat.unit || "",
      icon: stat.icon || "",
      order: stat.order || 0,
    });
  }

  function handleCancelEdit() {
    setEditingStat(null);
    setForm({ key: "", label: "", value: 0, unit: "", icon: "", order: 0 });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch("/api/stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        fetchStats();
        handleCancelEdit();
      } else {
        alert("Failed to save stat");
      }
    } catch (error) {
      console.error("Failed to save stat", error);
    }
  }

  if (loading) return <div className="text-gray-500">Loading stats...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-4">
        <h2 className="text-lg font-bold text-gray-900">Current Stats</h2>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50/50 border-b border-gray-100 text-gray-500">
              <tr>
                <th className="px-4 py-3 font-medium">Key</th>
                <th className="px-4 py-3 font-medium">Label</th>
                <th className="px-4 py-3 font-medium">Value</th>
                <th className="px-4 py-3 font-medium">Unit</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {stats.map((stat) => (
                <tr key={stat._id} className="hover:bg-gray-50/50">
                  <td className="px-4 py-3">{stat.key}</td>
                  <td className="px-4 py-3">{stat.label}</td>
                  <td className="px-4 py-3 font-bold text-gray-900">{stat.value}</td>
                  <td className="px-4 py-3">{stat.unit || "-"}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleEdit(stat)}
                      className="text-[#1F6F3D] hover:underline"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
              {stats.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-gray-500">
                    No stats found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          {editingStat ? "Edit Stat" : "Add New Stat"}
        </h2>
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <FormInput
            id="key"
            name="key"
            label="Key (unique identifier)"
            value={form.key}
            onChange={(e) => setForm({ ...form, key: e.target.value })}
            required
            disabled={!!editingStat}
          />
          <FormInput
            id="label"
            name="label"
            label="Display Label"
            value={form.label}
            onChange={(e) => setForm({ ...form, label: e.target.value })}
            required
          />
          <FormInput
            id="value"
            name="value"
            label="Value"
            type="number"
            value={form.value.toString()}
            onChange={(e) => setForm({ ...form, value: Number(e.target.value) })}
            required
          />
          <FormInput
            id="unit"
            name="unit"
            label="Unit (optional)"
            value={form.unit}
            onChange={(e) => setForm({ ...form, unit: e.target.value })}
          />
          <FormInput
            id="order"
            name="order"
            label="Display Order"
            type="number"
            value={form.order.toString()}
            onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
          />
          <div className="flex gap-2 pt-2">
            <Button type="submit" className="flex-1">
              Save
            </Button>
            {editingStat && (
              <Button type="button" variant="outline" onClick={handleCancelEdit} className="flex-1">
                Cancel
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
