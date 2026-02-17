"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useChatPanel } from "@/context/chat-panel-context"
import { useTranslation } from "@/context/language-context"
import { usePathname } from "next/navigation"
import ChatInput from "@/components/chat-input"

export default function ChatPanel() {
    const pathname = usePathname()
    const { isChatPanelOpen, setIsChatPanelOpen } = useChatPanel()
    const { t } = useTranslation()
    const [chatMessage, setChatMessage] = useState("")

    const [messages, setMessages] = useState([
        { role: "assistant", content: "Hi! I'm your AI Table assistant. Ask me anything about these models!" }
    ])

    // Only show on ai-table page
    const shouldShow = pathname === "/ai-table"

    const handleSendMessage = () => {
        if (!chatMessage.trim()) return
        const newMsg = { role: "user", content: chatMessage }
        setMessages([...messages, newMsg])
        setChatMessage("")

        // Simulate response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                role: "assistant",
                content: "That's a great question about the AI models. Most of these exhibit state-of-the-art performance in their respective categories."
            }])
        }, 1000)
    }

    if (!shouldShow) {
        return null
    }

    return (
        <aside
            className={cn(
                "fixed inset-y-0 right-0 z-50 flex flex-col bg-background/80 backdrop-blur-xl border-l border-border/50 transition-all duration-300 h-full overflow-hidden",
                "lg:static",
                isChatPanelOpen
                    ? "w-full sm:w-[350px] translate-x-0"
                    : "w-0 translate-x-full lg:translate-x-0"
            )}
        >
            <div className="flex flex-col h-full w-full">
                <div className="h-16 px-4 flex items-center justify-between border-b border-border/50">
                    <div className="flex items-center gap-2 font-medium">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        {t('btnAskAi')}
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => setIsChatPanelOpen(false)}>
                        <X className="h-4 w-4" />
                    </Button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
                    {messages.map((msg, i) => (
                        <div key={i} className={cn(
                            "flex flex-col max-w-[85%]",
                            msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
                        )}>
                            <div className={cn(
                                "px-3 py-2 rounded-2xl text-sm leading-relaxed",
                                msg.role === "user"
                                    ? "bg-primary text-primary-foreground rounded-tr-none"
                                    : "bg-muted text-foreground rounded-tl-none"
                            )}>
                                {msg.content}
                            </div>
                        </div>
                    ))}
                </div>

                <ChatInput
                    value={chatMessage}
                    onChange={setChatMessage}
                    onSend={handleSendMessage}
                />
            </div>
        </aside>
    )
}
