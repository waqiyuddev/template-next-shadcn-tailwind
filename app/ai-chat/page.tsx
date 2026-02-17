"use client"

import { useState } from "react"
import { User } from "lucide-react"
import { cn } from "@/lib/utils"
import ChatInput from "@/components/chat-input"

export default function ChatPage() {
    const [message, setMessage] = useState("")

    const handleSendMessage = () => {
        if (message.trim()) {
            // Here you would typically send the message to your backend or update chat state
            console.log("Sending message:", message)
            setMessage("")
        }
    }

    const [chats] = useState([
        { id: 1, title: "Website Design Feedback", active: true },
        { id: 2, title: "Next.js Best Practices", active: false },
        { id: 3, title: "Tailwind v4 Exploration", active: false },
        { id: 4, title: "AI Agent Implementation", active: false },
    ])

    const [messages] = useState([
        {
            role: "assistant",
            content: "Hello! I'm Q.ai, your personal assistant. How can I help you today?",
        },
        {
            role: "user",
            content: "Can you help me design a modern chat interface using Tailwind CSS?",
        },
        {
            role: "assistant",
            content: "Absolutely! I'd recommend using a layout with a sidebar for chat history and a clean, centered message area. You can add glassmorphism effects using `backdrop-blur` and `bg-white/10` to make it feel premium.",
        },
    ])

    return (
        <div className="flex flex-col h-full bg-background text-foreground overflow-hidden">
            {/* Message Feed */}

            {/* Message Feed */}
            <div className="flex-1 overflow-y-auto w-full scrollbar-thin">
                <div className="max-w-3xl mx-auto space-y-6 py-6 px-4 sm:px-6 sm:py-8">
                    {messages.map((msg, i) => (
                        <div
                            key={i}
                            className={cn(
                                "flex gap-3 sm:gap-4 items-start animate-in fade-in slide-in-from-bottom-2 duration-300",
                                msg.role === "user" ? "flex-row-reverse" : "flex-row"
                            )}
                        >
                            <div
                                className={cn(
                                    "w-7 h-7 sm:w-8 sm:h-8 rounded-lg shrink-0 flex items-center justify-center",
                                    msg.role === "assistant"
                                        ? "bg-primary text-primary-foreground shadow-sm"
                                        : "bg-secondary"
                                )}
                            >
                                {msg.role === "assistant" ? <span className="font-bold text-[10px] sm:text-xs">Q</span> : <User className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />}
                            </div>
                            <div
                                className={cn(
                                    "relative px-4 py-2 sm:py-3 rounded-2xl max-w-[88%] sm:max-w-[80%] text-sm leading-relaxed",
                                    msg.role === "user"
                                        ? "bg-primary text-primary-foreground rounded-tr-none"
                                        : "bg-muted shadow-sm ring-1 ring-border/50 rounded-tl-none text-foreground/90"
                                )}
                            >
                                {msg.content}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Message Input */}
            <div className="flex-none bg-transparent max-w-3xl mx-auto w-full">
                <ChatInput
                    value={message}
                    onChange={setMessage}
                    onSend={handleSendMessage}
                    placeholder="Ask Q anything..."
                />
            </div>
        </div>
    )
}
