"use client";
import { useState } from "react";
import Link from "next/link";
import { MessageSquare, Mic, AlertTriangle, FileText, Home } from "lucide-react";
import GramSaathi from "@/components/dashboard/GramSaathi";
import Suhani from "@/components/dashboard/Suhani";
import GrievanceForm from "@/components/dashboard/GrievanceForm";
import GramSabhaPrep from "@/components/dashboard/GramSabhaPrep";

const tabs = [
  { id: "gram-saathi", label: "Gram Saathi", sublabel: "AI Chatbot", icon: MessageSquare },
  { id: "suhani", label: "Suhani", sublabel: "Voice Agent", icon: Mic },
  { id: "grievance", label: "Register Grievance", sublabel: "Shikayat", icon: AlertTriangle },
  { id: "gram-sabha", label: "Gram Sabha Prep", sublabel: "Meeting", icon: FileText },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("gram-saathi");

  return (
    <div className="h-screen flex flex-col md:flex-row bg-gray-50">
      {/* Left Panel */}
      <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-gray-200 flex md:flex-col">
        {/* Logo */}
        <div className="hidden md:flex items-center gap-2 px-5 py-4 border-b border-gray-100">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
              <span className="text-white font-bold text-xs">ग्रा</span>
            </div>
            <span className="font-bold text-lg text-primary">GramMitra</span>
          </Link>
        </div>

        {/* Nav tabs */}
        <nav className="flex md:flex-col flex-1 overflow-x-auto md:overflow-x-visible md:py-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 md:px-5 py-3 md:py-3 text-left transition whitespace-nowrap md:whitespace-normal ${
                activeTab === tab.id
                  ? "bg-primary/5 text-primary border-b-2 md:border-b-0 md:border-r-2 border-primary"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <tab.icon size={18} className="flex-shrink-0" />
              <div className="hidden md:block">
                <div className="text-sm font-medium">{tab.label}</div>
                <div className="text-xs text-gray-400">{tab.sublabel}</div>
              </div>
              <span className="md:hidden text-xs font-medium">{tab.label}</span>
            </button>
          ))}
        </nav>

        {/* Home link */}
        <div className="hidden md:block px-5 py-3 border-t border-gray-100">
          <Link href="/" className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition">
            <Home size={16} /> Home
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {activeTab === "gram-saathi" && <GramSaathi />}
        {activeTab === "suhani" && <Suhani />}
        {activeTab === "grievance" && <GrievanceForm />}
        {activeTab === "gram-sabha" && <GramSabhaPrep />}
      </main>
    </div>
  );
}
