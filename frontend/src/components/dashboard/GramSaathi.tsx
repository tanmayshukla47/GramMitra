"use client";
import { useState, useRef, useEffect } from "react";
import { Send, Mic, MicOff, Bot, User } from "lucide-react";
import Markdown from "react-markdown";

interface Message {
  role: "user" | "ai";
  text: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://43.204.43.149:4001";

export default function GramSaathi() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", text: "🙏 Namaste! Main **Gram Saathi** hoon — aapka AI sahayak.\n\nMujhse poochein:\n- Sarkari yojana ki jaankari\n- Shikayat darj karna\n- Gram Sabha ki taiyari\n- Gaon ke vikas ke baare mein\n\nHindi mein type karein ya mic button se bolein!" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch(`${API_URL}/api/v1/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, language: "hi", session_id: sessionId || undefined }),
      });
      const data = await res.json();
      if (data.session_id) setSessionId(data.session_id);
      setMessages((prev) => [...prev, { role: "ai", text: data.response }]);
    } catch {
      setMessages((prev) => [...prev, { role: "ai", text: "🙏 Network error — kripya dobara try karein." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const toggleSpeechRecognition = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "hi-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      sendMessage(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-3 border-b border-gray-200 bg-white flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
          <Bot size={18} className="text-white" />
        </div>
        <div>
          <div className="font-semibold text-gray-900 text-sm">Gram Saathi — AI Chatbot</div>
          <div className="text-xs text-green-600">Claude Sonnet 4.5 • Hindi</div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`flex items-end gap-2 max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.role === "user" ? "bg-primary/10" : "bg-gradient-to-br from-primary to-primary-light"
              }`}>
                {msg.role === "user" ? <User size={12} className="text-primary" /> : <Bot size={12} className="text-white" />}
              </div>
              <div className={`px-3 py-2 rounded-2xl text-sm ${
                msg.role === "user"
                  ? "bg-primary text-white rounded-br-sm"
                  : "bg-white border border-gray-200 text-gray-800 rounded-bl-sm shadow-sm"
              }`}>
                {msg.role === "ai" ? (
                  <div className="prose prose-sm max-w-none [&>p]:my-1 [&>ul]:my-1 [&>h2]:text-sm [&>h2]:mt-2 [&>h2]:mb-1">
                    <Markdown>{msg.text}</Markdown>
                  </div>
                ) : (
                  <span>{msg.text}</span>
                )}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-2 items-center">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
              <Bot size={12} className="text-white" />
            </div>
            <div className="px-3 py-2 rounded-2xl bg-white border border-gray-200 shadow-sm">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick suggestions */}
      <div className="px-4 pb-2 flex gap-2 overflow-x-auto">
        {["Sadak toot gayi hai", "Yojana ki jaankari", "Paani ki dikkat", "Gram Sabha prep"].map((s) => (
          <button key={s} onClick={() => sendMessage(s)} className="px-3 py-1 rounded-full bg-white border border-gray-200 text-xs text-gray-600 whitespace-nowrap hover:border-primary/30 hover:text-primary transition">
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="px-4 py-3 bg-white border-t border-gray-200 flex items-center gap-2">
        <button
          onClick={toggleSpeechRecognition}
          className={`p-2.5 rounded-xl transition ${isListening ? "bg-red-500 text-white animate-pulse" : "bg-saffron/10 text-saffron hover:bg-saffron/20"}`}
          aria-label="Speech to text"
        >
          {isListening ? <MicOff size={18} /> : <Mic size={18} />}
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
          placeholder="Hindi mein type karein..."
          className="flex-1 px-4 py-2.5 rounded-xl bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        <button
          onClick={() => sendMessage(input)}
          disabled={!input.trim()}
          className="p-2.5 rounded-xl bg-primary text-white hover:bg-primary-dark transition disabled:opacity-50"
          aria-label="Send"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
