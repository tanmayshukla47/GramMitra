"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Mic } from "lucide-react";

const demoMessages = [
  { role: "user" as const, text: "Hamare gaon mein sadak toot gayi hai." },
  { role: "ai" as const, text: "🙏 Namaste! Main aapki shikayat samajh gaya hoon.\n\n✅ Shikayat darj ki gayi: Sadak kharab — Category: Road Infrastructure\n📋 Grievance ID: GRM-2024-0847\n🔔 Gram Panchayat ko suchit kiya gaya\n📊 Dashboard mein track karein\n\n💡 Suggestion: PMGSY yojana ke tahat sadak nirman ka proposal taiyar kiya ja sakta hai. Kya main Gram Sabha agenda mein add karun?" },
];

export default function Demo() {
  const [messages, setMessages] = useState(demoMessages);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "🤖 Main aapki baat samajh raha hoon. Kripya thoda intezaar karein, main aapke liye jaankari dhundh raha hoon..." },
      ]);
    }, 1000);
  };

  return (
    <section id="demo" className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            See <span className="text-gradient">GramMitra</span> in Action
          </h2>
          <p className="text-gray-600">Experience how a citizen interacts with the AI governance copilot.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-gray-200 shadow-xl overflow-hidden bg-white"
        >
          {/* Chat header */}
          <div className="px-6 py-4 bg-gradient-to-r from-primary to-primary-light text-white flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-lg">🤖</span>
            </div>
            <div>
              <div className="font-semibold">GramMitra AI</div>
              <div className="text-xs text-white/80">Citizen Assistance Agent • Online</div>
            </div>
          </div>

          {/* Messages */}
          <div className="p-6 space-y-4 max-h-96 overflow-y-auto bg-gray-50/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-primary text-white rounded-br-md"
                      : "bg-white border border-gray-200 text-gray-800 rounded-bl-md"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="px-4 py-3 border-t border-gray-100 flex items-center gap-2">
            <button className="p-3 rounded-xl bg-saffron/10 text-saffron hover:bg-saffron/20 transition" aria-label="Voice input">
              <Mic size={20} />
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Hindi mein type karein..."
              className="flex-1 px-4 py-3 rounded-xl bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <button
              onClick={handleSend}
              className="p-3 rounded-xl bg-primary text-white hover:bg-primary-dark transition"
              aria-label="Send message"
            >
              <Send size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
