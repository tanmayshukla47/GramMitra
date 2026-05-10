"use client";
import { motion } from "framer-motion";

const regions = [
  { state: "Rajasthan", emoji: "🏜️", focus: ["Water Scarcity", "Rural Infrastructure", "Livelihood Programs", "Solar & Renewable Energy"] },
  { state: "Uttar Pradesh", emoji: "🏛️", focus: ["Welfare Access", "Citizen Grievances", "Rural Employment", "Population-Scale Governance"] },
  { state: "Bihar", emoji: "📚", focus: ["Education", "Rural Healthcare", "Migration Support", "Infrastructure Tracking"] },
];

export default function Regions() {
  return (
    <section id="regions" className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Optimized for <span className="text-gradient">Target Regions</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Deeply customized for the governance challenges and communication patterns of each state.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {regions.map((r, i) => (
            <motion.div
              key={r.state}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm"
            >
              <div className="text-4xl mb-4">{r.emoji}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{r.state}</h3>
              <ul className="space-y-2">
                {r.focus.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-light" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
