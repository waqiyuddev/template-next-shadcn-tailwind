"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

interface ChatPanelContextType {
    isChatPanelOpen: boolean
    setIsChatPanelOpen: (open: boolean) => void
    toggleChatPanel: () => void
}

const ChatPanelContext = createContext<ChatPanelContextType | undefined>(undefined)

export function useChatPanel() {
    const context = useContext(ChatPanelContext)
    if (!context) {
        throw new Error("useChatPanel must be used within ChatPanelProvider")
    }
    return context
}

export function ChatPanelProvider({ children }: { children: React.ReactNode }) {
    const [isChatPanelOpen, setIsChatPanelOpen] = useState(false)

    const toggleChatPanel = () => setIsChatPanelOpen(prev => !prev)

    return (
        <ChatPanelContext.Provider value={{ isChatPanelOpen, setIsChatPanelOpen, toggleChatPanel }}>
            {children}
        </ChatPanelContext.Provider>
    )
}
