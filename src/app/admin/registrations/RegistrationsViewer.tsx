"use client";

import { useState, useEffect } from "react";

type Tab = "volunteer" | "blood-donation" | "book-donation" | "donation";

export default function RegistrationsViewer() {
  const [activeTab, setActiveTab] = useState<Tab>("volunteer");
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const res = await fetch(`/api/${activeTab}`);
        if (res.ok) {
          const json = await res.json();
          setData(json);
        } else {
          setData([]);
        }
      } catch (error) {
        console.error("Failed to fetch data", error);
        setData([]);
      }
      setLoading(false);
    }
    fetchData();
  }, [activeTab]);

  const tabs: { id: Tab; label: string }[] = [
    { id: "volunteer", label: "Volunteers" },
    { id: "blood-donation", label: "Blood Donors" },
    { id: "book-donation", label: "Book Donations" },
    { id: "donation", label: "Financial Donations" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex space-x-2 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`py-2 px-4 border-b-2 transition-colors ${
              activeTab === tab.id
                ? "border-[#7C3AED] text-[#7C3AED] font-semibold"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-gray-500">Loading records...</div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
          {data.length === 0 ? (
            <div className="p-6 text-gray-500 text-center">No records found.</div>
          ) : (
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50/50 border-b border-gray-100 text-gray-500">
                <tr>
                  {Object.keys(data[0])
                    .filter((key) => key !== "_id" && key !== "__v")
                    .map((key) => (
                      <th key={key} className="px-4 py-3 font-medium capitalize">
                        {key}
                      </th>
                    ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data.map((row, i) => (
                  <tr key={row._id || i} className="hover:bg-gray-50/50">
                    {Object.entries(row)
                      .filter(([key]) => key !== "_id" && key !== "__v")
                      .map(([key, val], j) => (
                        <td key={j} className="px-4 py-3 whitespace-nowrap">
                          {typeof val === "object" ? JSON.stringify(val) : String(val)}
                        </td>
                      ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
