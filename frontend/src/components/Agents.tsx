"use client";
import { motion } from "framer-motion";
import { Users, Building2, AlertTriangle, TrendingUp, Map } from "lucide-react";

const agents = [
  { icon: Users, name: "Nagrik Sahayata", nameEn: "Citizen Help", desc: "Yojana ki jaankari, eligibility check, Hindi mein sawaal-jawab", color: "from-green-500 to-emerald-600" },
  { icon: Building2, name: "Panchayat Karyalay", nameEn: "Governance", desc: "Gram Sabha ki taiyari, resolution drafting, gaon ki planning", color: "from-blue-500 to-cyan-600" },
  { icon: AlertTriangle, name: "Shikayat Nivaran", nameEn: "Grievance", desc: "Shikayat darj karna, sahi vibhag ko bhejna, status track karna", color: "from-orange-500 to-red-500" },
  { icon: TrendingUp, name: "Yojana Sahayak", nameEn: "Welfare", desc: "Sahi yojana suggest karna, gaon mein kaun chhoot raha hai — pata lagana", color: "from-purple-500 to-indigo-600" },
  { icon: Map, name: "Vikas Yojana", nameEn: "Development", desc: "Gaon mein kya banana chahiye, kahan paisa lagana chahiye — AI batayega", color: "from-teal-500 to-green-600" },
];

export default function Agents() {
  return (
    <section id="agents" className="py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Aapke <span className="text-gradient">5 AI Sahayak</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            Har kaam ke liye ek alag AI helper — jo sirf baat nahi karta, kaam bhi karta hai.
          </p>
        </motion.div>

        <div className="space-y-3">
          {agents.map((agent, i) => (
            <motion.div
              key={agent.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all"
            >
              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br ${agent.color} flex items-center justify-center flex-shrink-0`}>
                <agent.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
                  {agent.name} <span className="text-gray-400 font-normal text-xs">({agent.nameEn})</span>
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 truncate sm:whitespace-normal">{agent.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
