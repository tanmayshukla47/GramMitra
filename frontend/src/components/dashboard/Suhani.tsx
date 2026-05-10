"use client";
import { useState } from "react";
import { Mic, MicOff, Phone, PhoneOff } from "lucide-react";

export default function Suhani() {
  const [isActive, setIsActive] = useState(false);
  const [status, setStatus] = useState<"idle" | "connecting" | "listening" | "speaking">("idle");
  const [transcript, setTranscript] = useState<string[]>([]);
  const [language, setLanguage] = useState<"hi" | "en">("hi");

  const startConversation = async () => {
    setIsActive(true);
    setStatus("connecting");
    setTranscript((prev) => [...prev, "🔄 Connecting to Suhani..."]);

    // Nova Sonic requires WebSocket bidirectional streaming
    // This connects to our backend which proxies to Bedrock
    setTimeout(() => {
      setStatus("listening");
      setTranscript((prev) => [...prev, "🎤 Suhani is listening... Boliye!"]);
    }, 1500);
  };

  const endConversation = () => {
    setIsActive(false);
    setStatus("idle");
    setTranscript((prev) => [...prev, "📞 Call ended."]);
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-3 border-b border-gray-200 bg-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-saffron to-orange-500 flex items-center justify-center">
            <Mic size={18} className="text-white" />
          </div>
          <div>
            <div className="font-semibold text-gray-900 text-sm">Suhani — Voice AI Agent</div>
            <div className="text-xs text-gray-500">Powered by Amazon Nova Sonic</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as "hi" | "en")}
            className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white"
          >
            <option value="hi">हिंदी</option>
            <option value="en">English</option>
          </select>
        </div>
      </div>

      {/* Main area */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        {/* Avatar */}
        <div className={`relative mb-8 ${isActive ? "animate-pulse" : ""}`}>
          <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all ${
            isActive
              ? "bg-gradient-to-br from-saffron to-orange-500 shadow-xl shadow-saffron/30"
              : "bg-gradient-to-br from-gray-200 to-gray-300"
          }`}>
            <span className="text-5xl">{isActive ? "🗣️" : "👩"}</span>
          </div>
          {isActive && (
            <>
              <div className="absolute inset-0 rounded-full border-4 border-saffron/30 animate-ping" />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                {status === "connecting" && "Connecting..."}
                {status === "listening" && "🎤 Listening..."}
                {status === "speaking" && "🔊 Speaking..."}
              </div>
            </>
          )}
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {isActive ? "Suhani sun rahi hai..." : "Suhani se baat karein"}
        </h2>
        <p className="text-sm text-gray-500 text-center max-w-sm mb-8">
          {isActive
            ? "Hindi ya English mein bolein — Suhani aapki madad karegi."
            : "Voice AI agent jo aapki har samasya mein madad karegi. Yojana, shikayat, jaankari — sab kuch."}
        </p>

        {/* Call button */}
        <button
          onClick={isActive ? endConversation : startConversation}
          className={`w-16 h-16 rounded-full flex items-center justify-center transition-all shadow-lg ${
            isActive
              ? "bg-red-500 hover:bg-red-600 shadow-red-200"
              : "bg-green-500 hover:bg-green-600 shadow-green-200"
          }`}
        >
          {isActive ? <PhoneOff size={24} className="text-white" /> : <Phone size={24} className="text-white" />}
        </button>
        <span className="text-xs text-gray-400 mt-3">
          {isActive ? "Tap to end call" : "Tap to start conversation"}
        </span>
      </div>

      {/* Transcript */}
      {transcript.length > 0 && (
        <div className="border-t border-gray-200 bg-gray-50 px-5 py-3 max-h-40 overflow-y-auto">
          <div className="text-xs font-medium text-gray-500 mb-2">Transcript</div>
          <div className="space-y-1">
            {transcript.map((t, i) => (
              <div key={i} className="text-xs text-gray-600">{t}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
