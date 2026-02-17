"use client"

import React, { createContext, useContext, useEffect, useState } from "react"

export type AccentColor = "slate" | "pink" | "blue" | "indigo" | "amber" | "rose" | "emerald"

type AccentContextType = {
    accent: AccentColor
    setAccent: (color: AccentColor) => void
}

const AccentContext = createContext<AccentContextType | undefined>(undefined)

export function AccentProvider({ children }: { children: React.ReactNode }) {
    const [accent, setAccentState] = useState<AccentColor>("slate")
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        const savedAccent = localStorage.getItem("accent-color") as AccentColor
        if (savedAccent) {
            setAccentState(savedAccent)
            document.body.setAttribute("data-accent", savedAccent)
        }
        setMounted(true)
    }, [])

    const setAccent = (color: AccentColor) => {
        setAccentState(color)
        localStorage.setItem("accent-color", color)
        document.body.setAttribute("data-accent", color)
    }

    return (
        <AccentContext.Provider value={{ accent, setAccent }}>
            {children}
        </AccentContext.Provider>
    )
}

export function useAccent() {
    const context = useContext(AccentContext)
    if (context === undefined) {
        throw new Error("useAccent must be used within an AccentProvider")
    }
    return context
}
