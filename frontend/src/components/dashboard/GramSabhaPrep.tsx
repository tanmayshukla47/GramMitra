"use client";
import { useState } from "react";
import { FileText, Plus, CheckCircle } from "lucide-react";

const suggestedAgenda = [
  "Ward 7 — Paani supply samasya (Critical)",
  "Ward 3 — Sadak repair proposal",
  "GPDP 2024-25 plan discussion",
  "New scheme beneficiary selection",
  "MGNREGA kaam ki progress review",
  "School building repair fund",
];

export default function GramSabhaPrep() {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [customItem, setCustomItem] = useState("");

  const toggleItem = (item: string) => {
    setSelectedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const addCustom = () => {
    if (customItem.trim()) {
      setSelectedItems((prev) => [...prev, customItem.trim()]);
      setCustomItem("");
    }
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="px-5 py-3 border-b border-gray-200 bg-white flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center">
          <FileText size={18} className="text-purple-600" />
        </div>
        <div>
          <div className="font-semibold text-gray-900 text-sm">Gram Sabha Preparation</div>
          <div className="text-xs text-gray-500">Meeting agenda & resolution drafting</div>
        </div>
      </div>

      <div className="p-5 max-w-lg space-y-5">
        {/* AI Suggested Agenda */}
        <div>
          <h3 className="text-sm font-semibold text-gray-800 mb-3">🤖 AI Suggested Agenda Items</h3>
          <div className="space-y-2">
            {suggestedAgenda.map((item) => (
              <button
                key={item}
                onClick={() => toggleItem(item)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-left text-sm transition border ${
                  selectedItems.includes(item)
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-gray-200 text-gray-700 hover:border-gray-300"
                }`}
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  selectedItems.includes(item) ? "border-primary bg-primary" : "border-gray-300"
                }`}>
                  {selectedItems.includes(item) && <CheckCircle size={12} className="text-white" />}
                </div>
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Add custom */}
        <div>
          <h3 className="text-sm font-semibold text-gray-800 mb-2">➕ Apna agenda item add karein</h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={customItem}
              onChange={(e) => setCustomItem(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addCustom()}
              placeholder="Naya agenda item..."
              className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <button onClick={addCustom} className="p-2 rounded-lg bg-primary text-white">
              <Plus size={18} />
            </button>
          </div>
        </div>

        {/* Selected summary */}
        {selectedItems.length > 0 && (
          <div className="p-4 rounded-xl bg-green-50 border border-green-200">
            <h3 className="text-sm font-semibold text-green-800 mb-2">📋 Selected Agenda ({selectedItems.length} items)</h3>
            <ol className="list-decimal list-inside space-y-1">
              {selectedItems.map((item, i) => (
                <li key={i} className="text-sm text-green-700">{item}</li>
              ))}
            </ol>
            <button className="mt-3 px-4 py-2 bg-primary text-white rounded-lg text-xs font-medium">
              Resolution Draft Generate Karein →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
