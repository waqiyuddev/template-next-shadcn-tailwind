"use client"

import React, { useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
    Plus,
    Mic,
    Sparkles,
    Globe,
    ArrowUp,
    FileUp,
} from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

interface ChatInputProps {
    value: string
    onChange: (value: string) => void
    onSend: () => void
    placeholder?: string
    disabled?: boolean
}

export default function ChatInput({ value, onChange, onSend, placeholder = "Type a message...", disabled = false }: ChatInputProps) {
    const textareaRef = useRef<HTMLTextAreaElement>(null)

    useEffect(() => {
        if (textareaRef.current && value) {
            textareaRef.current.style.height = "24px" // Reset to single line
            const scrollHeight = textareaRef.current.scrollHeight
            const maxHeight = 200
            const nextHeight = Math.min(scrollHeight, maxHeight)
            textareaRef.current.style.height = `${Math.max(24, nextHeight)}px`
        }
    }, [value])

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            onSend()
        }
    }

    return (
        <div className="p-4 border-t border-border/50 bg-transparent">
            <div className="flex flex-col w-full rounded-2xl border border-border/30 bg-muted/30 shadow-sm transition-all focus-within:border-primary/30 focus-within:ring-1 focus-within:ring-primary/20">
                {/* Textarea Area */}
                <div className="px-3 pt-2">
                    <Textarea
                        ref={textareaRef}
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder={placeholder}
                        rows={1}
                        disabled={disabled}
                        className="w-full resize-none border-none bg-transparent p-0 text-sm focus-visible:ring-0 !min-h-0 max-h-[200px] overflow-y-auto scrollbar-thin shadow-none placeholder:text-muted-foreground/50"
                        onKeyDown={handleKeyDown}
                    />
                </div>

                {/* Bottom Actions Bar */}
                <div className="flex items-center justify-between px-1.5 pb-1.5 h-10">
                    {/* Left Side: Plus Dropdown */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-muted/50 transition-colors">
                                <Plus className="w-4 h-4 text-muted-foreground" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-48 p-1.5 rounded-xl border-border/50 shadow-xl">
                            <DropdownMenuItem className="gap-2.5 py-2 cursor-pointer rounded-lg hover:bg-accent group">
                                <FileUp className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                                <span className="text-xs font-medium">Add photos & files</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2.5 py-2 cursor-pointer rounded-lg hover:bg-accent group">
                                <Sparkles className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                                <span className="text-xs font-medium">Create image</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2.5 py-2 cursor-pointer rounded-lg hover:bg-accent group">
                                <Globe className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                                <span className="text-xs font-medium">Web search</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Right Side: Mic & Send Buttons */}
                    <div className="flex gap-1 items-center">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-muted/50 transition-colors">
                            <Mic className="w-4 h-4 text-muted-foreground" />
                        </Button>
                        <Button
                            size="icon"
                            className={cn(
                                "h-7 w-7 rounded-full transition-all flex items-center justify-center shadow-lg shadow-primary/20",
                                value.trim() ? "bg-primary text-primary-foreground scale-100" : "bg-muted text-muted-foreground scale-95 opacity-50"
                            )}
                            onClick={onSend}
                            disabled={!value.trim() || disabled}
                        >
                            <ArrowUp className="w-3.5 h-3.5" />
                        </Button>
                    </div>
                </div>
            </div>
            <p className="text-[9px] text-center text-muted-foreground/60 w-full mt-2">
                AI can make mistakes. Check important info.
            </p>
        </div>
    )
}
