"use client";
import { useState } from "react";
import { AlertTriangle, CheckCircle } from "lucide-react";

const categories = [
  { value: "water", label: "💧 Paani / Water" },
  { value: "road", label: "🛣️ Sadak / Road" },
  { value: "electricity", label: "⚡ Bijli / Electricity" },
  { value: "sanitation", label: "🧹 Safai / Sanitation" },
  { value: "healthcare", label: "🏥 Swasthya / Healthcare" },
  { value: "education", label: "📚 Shiksha / Education" },
  { value: "other", label: "📋 Anya / Other" },
];

export default function GrievanceForm() {
  const [form, setForm] = useState({ description: "", category: "", ward: "", name: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);
  const [grievanceId, setGrievanceId] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.description || !form.category) return;

    const id = `GRM-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    setGrievanceId(id);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <CheckCircle size={32} className="text-green-600" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Shikayat Darj Ho Gayi! ✅</h2>
        <p className="text-sm text-gray-600 mb-1">Grievance ID: <span className="font-mono font-bold">{grievanceId}</span></p>
        <p className="text-sm text-gray-500 mb-6">Gram Panchayat ko suchit kar diya gaya hai.</p>
        <button
          onClick={() => { setSubmitted(false); setForm({ description: "", category: "", ward: "", name: "", phone: "" }); }}
          className="px-6 py-2 bg-primary text-white rounded-lg text-sm font-medium"
        >
          Nayi Shikayat Darj Karein
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="px-5 py-3 border-b border-gray-200 bg-white flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center">
          <AlertTriangle size={18} className="text-orange-600" />
        </div>
        <div>
          <div className="font-semibold text-gray-900 text-sm">Shikayat Darj Karein</div>
          <div className="text-xs text-gray-500">Register Grievance</div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-5 space-y-4 max-w-lg">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Samasya ka vivaran *</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Apni samasya yahan likhein... (e.g. Hamare gaon mein sadak toot gayi hai)"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 min-h-[100px]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
          <div className="grid grid-cols-2 gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setForm({ ...form, category: cat.value })}
                className={`px-3 py-2 rounded-lg text-xs text-left border transition ${
                  form.category === cat.value
                    ? "border-primary bg-primary/5 text-primary font-medium"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ward</label>
            <input
              type="text"
              value={form.ward}
              onChange={(e) => setForm({ ...form, ward: e.target.value })}
              placeholder="Ward number"
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Mobile number"
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Aapka Naam</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Naam (optional)"
            className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-primary text-white rounded-xl font-medium text-sm hover:bg-primary-dark transition"
        >
          Shikayat Darj Karein →
        </button>
      </form>
    </div>
  );
}
