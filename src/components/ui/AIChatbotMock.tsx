"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircleCode, X, Send, Bot, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  sender: "ai" | "user";
  text: string;
}

const PRESETS = [
  { q: "Is Root Canal Treatment painful?", a: "With modern rotary technology and local numbing gels used by Dr. Monika Masal, root canals at Total 32 are virtually painless! Most patients say it feels no different than a standard filling." },
  { q: "What are the clinic timings?", a: "Total 32 is open Mon, Wed, Thu, Fri, Sat from 9 AM to 8 PM, and Tuesday from 9 AM to 5 PM. We are closed on Sundays." },
  { q: "Where is the clinic located?", a: "We are located at: Prabhu Shri Ram Mandir, Sangli, to Civil Hospital Rd, Shivaji Nagar, Khanbhag, Sangli, Maharashtra 416416." },
  { q: "How much does a checkup cost?", a: "Our premium diagnostic checkup and consultation ranges between ₹300 - ₹500, which includes dental imaging and personalized treatment planning." }
];

export default function AIChatbotMock() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", sender: "ai", text: "Hello! I am Aura, your Total 32 Dental Assistant. How can I help you with your smile today?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = async (text: string) => {
    const userMsg: Message = { id: Date.now().toString(), sender: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate AI response
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // Find match in presets
    const match = PRESETS.find((p) => p.q.toLowerCase() === text.toLowerCase());
    const replyText = match 
      ? match.a 
      : "Thank you for your question! For custom treatments or specific questions, please feel free to book a direct consultation with Dr. Monika Masal, or contact us at 083900 59422.";

    setMessages((prev) => [...prev, { id: (Date.now() + 1).toString(), sender: "ai", text: replyText }]);
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 font-sans">
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg shadow-slate-950/20 hover:bg-slate-800 transition-all"
        aria-label="Ask AI Assistant"
      >
        <MessageCircleCode className="h-6 w-6 text-teal-400" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50, x: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50, x: -10 }}
            className="absolute bottom-20 left-0 w-80 sm:w-96 overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-100 flex flex-col h-[480px]"
          >
            {/* Header */}
            <div className="bg-slate-900 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-500/10 border border-teal-500/20">
                  <Bot className="h-5 w-5 text-teal-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold font-outfit text-white">Total 32 Smart Assistant</h4>
                  <span className="text-[10px] text-teal-400 font-medium">AURA AI • Ready to Help</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50">
              {messages.map((m) => (
                <div 
                  key={m.id} 
                  className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex items-start gap-2.5 max-w-[80%]`}>
                    {m.sender === "ai" && (
                      <div className="h-6 w-6 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 text-slate-600 mt-1">
                        <Bot className="h-3.5 w-3.5" />
                      </div>
                    )}
                    <div 
                      className={`rounded-2xl p-3 text-xs leading-relaxed ${
                        m.sender === "user" 
                          ? "bg-slate-900 text-white rounded-tr-none" 
                          : "bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none"
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2.5 max-w-[80%]">
                    <div className="h-6 w-6 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 text-slate-600">
                      <Bot className="h-3.5 w-3.5" />
                    </div>
                    <div className="rounded-2xl rounded-tl-none p-3 bg-white border border-slate-100 flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce"></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Presets */}
            <div className="p-3 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto scrollbar-none">
              {PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(p.q)}
                  className="flex-shrink-0 bg-slate-50 border border-slate-200/80 rounded-full px-3.5 py-1.5 text-[10px] text-slate-600 font-medium hover:bg-teal-50 hover:border-teal-300 hover:text-teal-700 transition-all active:scale-95"
                >
                  {p.q}
                </button>
              ))}
            </div>

            {/* Input area */}
            <div className="p-3 bg-white border-t border-slate-100 flex gap-2">
              <input
                type="text"
                placeholder="Ask Aura something..."
                onKeyDown={(e) => {
                  if (e.key === "Enter" && e.currentTarget.value.trim()) {
                    handleSendMessage(e.currentTarget.value);
                    e.currentTarget.value = "";
                  }
                }}
                className="flex-1 text-xs border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
              />
              <button 
                onClick={(e) => {
                  const input = e.currentTarget.previousSibling as HTMLInputElement;
                  if (input.value.trim()) {
                    handleSendMessage(input.value);
                    input.value = "";
                  }
                }}
                className="h-8 w-8 rounded-xl bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800 transition-colors"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
