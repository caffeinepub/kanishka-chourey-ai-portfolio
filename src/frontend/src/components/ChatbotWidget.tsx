import { Bot, Loader2, MessageSquare, Send, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useAddChat, useGetAllChats } from "../hooks/useQueries";
import type { ChatMessage } from "../hooks/useQueries";

function formatTime(ts: bigint): string {
  try {
    const ms = Number(ts / 1_000_000n);
    const d = new Date(ms);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
}

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [localMessages, setLocalMessages] = useState<ChatMessage[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const messageCountRef = useRef(0);

  const { data: chatHistory } = useGetAllChats();
  const { mutate: sendMessage, isPending } = useAddChat();

  useEffect(() => {
    if (chatHistory) setLocalMessages(chatHistory);
  }, [chatHistory]);

  useEffect(() => {
    if (localMessages.length !== messageCountRef.current || isPending) {
      messageCountRef.current = localMessages.length;
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  });

  const handleSend = () => {
    if (!input.trim() || isPending) return;
    const msg = input.trim();
    setInput("");
    sendMessage(msg, {
      onSuccess: (reply) => {
        setLocalMessages((prev) => [...prev, reply]);
      },
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            data-ocid="chat.panel"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="w-80 sm:w-96 rounded-2xl overflow-hidden shadow-glass"
            style={{
              background:
                "linear-gradient(180deg, rgba(20,30,42,0.95) 0%, rgba(14,22,32,0.98) 100%)",
              border: "1px solid rgba(76,195,255,0.15)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{
                background:
                  "linear-gradient(135deg, rgba(76,195,255,0.15) 0%, rgba(47,141,255,0.1) 100%)",
                borderBottom: "1px solid rgba(76,195,255,0.1)",
              }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #4CC3FF, #2F8DFF)",
                  }}
                >
                  <Bot size={16} color="#0B0F14" />
                </div>
                <div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "#F2F5F8" }}
                  >
                    AI Assistant
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    <span className="text-xs" style={{ color: "#8E98A6" }}>
                      Online
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                data-ocid="chat.close_button"
                onClick={() => setOpen(false)}
                className="w-7 h-7 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
                style={{ color: "#8E98A6" }}
              >
                <X size={14} />
              </button>
            </div>

            {/* Messages */}
            <div className="h-72 overflow-y-auto px-4 py-4 flex flex-col gap-3">
              {localMessages.length === 0 && (
                <div
                  className="flex flex-col items-center justify-center h-full gap-3"
                  data-ocid="chat.empty_state"
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{
                      background: "rgba(76,195,255,0.1)",
                      border: "1px solid rgba(76,195,255,0.2)",
                    }}
                  >
                    <Bot size={24} color="#4CC3FF" />
                  </div>
                  <div className="text-center">
                    <div
                      className="text-sm font-medium"
                      style={{ color: "#F2F5F8" }}
                    >
                      Hi! I'm Kanishka's AI
                    </div>
                    <div className="text-xs mt-1" style={{ color: "#8E98A6" }}>
                      Ask me anything about his work!
                    </div>
                  </div>
                </div>
              )}

              {localMessages.map((msg, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: chat messages have no stable id
                <div key={i} className="flex flex-col gap-2">
                  <div className="flex justify-end">
                    <div className="flex items-end gap-2 max-w-[80%]">
                      <div className="flex flex-col items-end gap-1">
                        <div
                          className="px-3 py-2 rounded-2xl rounded-br-sm text-xs"
                          style={{
                            background:
                              "linear-gradient(135deg, #4CC3FF, #2F8DFF)",
                            color: "#0B0F14",
                            fontWeight: 500,
                          }}
                        >
                          {msg.userMessage}
                        </div>
                        <span className="text-xs" style={{ color: "#8E98A6" }}>
                          {formatTime(msg.timestamp)}
                        </span>
                      </div>
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: "rgba(76,195,255,0.2)" }}
                      >
                        <User size={12} color="#4CC3FF" />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-start">
                    <div className="flex items-end gap-2 max-w-[80%]">
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          background:
                            "linear-gradient(135deg, #4CC3FF, #2F8DFF)",
                        }}
                      >
                        <Bot size={12} color="#0B0F14" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <div
                          className="px-3 py-2 rounded-2xl rounded-bl-sm text-xs"
                          style={{
                            background: "rgba(40,52,66,0.8)",
                            color: "#B7C0CB",
                            border: "1px solid rgba(58,71,86,0.4)",
                          }}
                        >
                          {msg.botReply}
                        </div>
                        <span className="text-xs" style={{ color: "#8E98A6" }}>
                          {formatTime(msg.timestamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {isPending && (
                <div
                  data-ocid="chat.loading_state"
                  className="flex justify-start"
                >
                  <div className="flex items-end gap-2">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center"
                      style={{
                        background: "linear-gradient(135deg, #4CC3FF, #2F8DFF)",
                      }}
                    >
                      <Bot size={12} color="#0B0F14" />
                    </div>
                    <div
                      className="px-3 py-2 rounded-2xl rounded-bl-sm"
                      style={{
                        background: "rgba(40,52,66,0.8)",
                        border: "1px solid rgba(58,71,86,0.4)",
                      }}
                    >
                      <Loader2
                        size={14}
                        className="animate-spin"
                        style={{ color: "#4CC3FF" }}
                      />
                    </div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div
              className="px-4 py-3 flex items-center gap-2"
              style={{ borderTop: "1px solid rgba(58,71,86,0.3)" }}
            >
              <input
                data-ocid="chat.input"
                type="text"
                placeholder="Ask me anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 text-xs outline-none bg-transparent"
                style={{
                  padding: "8px 12px",
                  background: "rgba(28,38,52,0.6)",
                  border: "1px solid rgba(58,71,86,0.4)",
                  borderRadius: "20px",
                  color: "#F2F5F8",
                }}
              />
              <button
                type="button"
                data-ocid="chat.primary_button"
                onClick={handleSend}
                disabled={!input.trim() || isPending}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 disabled:opacity-50"
                style={{
                  background: "linear-gradient(135deg, #4CC3FF, #2F8DFF)",
                }}
              >
                <Send size={14} color="#0B0F14" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        data-ocid="chat.open_modal_button"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg, #4CC3FF, #2F8DFF)",
          boxShadow:
            "0 0 20px rgba(76,195,255,0.4), 0 4px 20px rgba(0,0,0,0.4)",
        }}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div
              key="x"
              initial={{ rotate: -90 }}
              animate={{ rotate: 0 }}
              exit={{ rotate: 90 }}
            >
              <X size={22} color="#0B0F14" />
            </motion.div>
          ) : (
            <motion.div
              key="msg"
              initial={{ rotate: 90 }}
              animate={{ rotate: 0 }}
              exit={{ rotate: -90 }}
            >
              <MessageSquare size={22} color="#0B0F14" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
