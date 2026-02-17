"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    Plus,
    MessageSquare,
    Database,
    Settings,
    User,
    PanelLeft,
    Globe,
    Search,
    Image as ImageIcon,
    LayoutGrid,
    Cpu,
    BookOpen,
    MoreHorizontal
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useSidebar } from "@/context/sidebar-context"
import { useTranslation } from "@/context/language-context"

export default function Sidebar() {
    const pathname = usePathname()
    const { isSidebarOpen, setIsSidebarOpen, toggleSidebar } = useSidebar()
    const { t } = useTranslation()

    const isChatPage = pathname === "/ai-chat"
    const isTablePage = pathname === "/ai-table"

    // Only show sidebar on chat and ai-table pages
    const shouldShowSidebar = isChatPage || isTablePage

    if (!shouldShowSidebar) {
        return null
    }

    // Nav Items for the rail
    const navItems = [
        { icon: Plus, label: t('newChat'), href: "/ai-chat" },
        { icon: Search, label: t('search') || "Search", href: "#" },
        { icon: ImageIcon, label: t('images') || "Images", href: "#" },
        { icon: LayoutGrid, label: t('apps') || "Apps", href: "#" },
        { icon: Cpu, label: "Codex", href: "#" },
        { icon: BookOpen, label: "GPTs", href: "#" },
    ]

    return (
        <>
            {/* MOBILE BACKDROP */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm sm:hidden animate-in fade-in duration-300"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* SIDEBAR */}
            <aside
                className={cn(
                    "fixed inset-y-0 left-0 z-50 flex flex-col bg-background/60 backdrop-blur-xl border-r border-border/50 transition-all duration-300 h-full overflow-hidden",
                    "sm:static",
                    isSidebarOpen
                        ? "w-[280px] translate-x-0"
                        : "w-16 -translate-x-full sm:translate-x-0"
                )}
            >
                <div className="flex flex-col h-full">
                    {/* Header: Toggle */}
                    <div className="h-16 flex items-center px-4 shrink-0 overflow-hidden">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleSidebar}
                            className="h-10 w-10 shrink-0 text-muted-foreground hover:bg-accent"
                        >
                            <PanelLeft className="w-5 h-5" />
                        </Button>
                    </div>

                    {/* Rail / Main Navigation */}
                    <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1 scrollbar-none">
                        {navItems.map((item, i) => (
                            <Button
                                key={i}
                                variant="ghost"
                                size={isSidebarOpen ? "default" : "icon"}
                                className={cn(
                                    "w-full flex items-center transition-all duration-200",
                                    isSidebarOpen ? "justify-start gap-3 h-10 px-3" : "justify-center h-10 px-0"
                                )}
                                asChild
                            >
                                <Link href={item.href}>
                                    <item.icon className="w-5 h-5 shrink-0 text-muted-foreground" />
                                    {isSidebarOpen && <span className="truncate text-sm font-medium animate-in slide-in-from-left-2 duration-300">{item.label}</span>}
                                </Link>
                            </Button>
                        ))}

                        {/* Divider */}
                        {isSidebarOpen && (
                            <div className="my-6 px-3">
                                <div className="h-px bg-border/50 w-full" />
                            </div>
                        )}

                        {/* Content Lists (only in expanded mode) */}
                        {isSidebarOpen && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
                                {isChatPage && (
                                    <div>
                                        <div className="px-3 mb-2 text-[10px] font-bold text-muted-foreground/50 uppercase tracking-widest">
                                            {t('recentChats')}
                                        </div>
                                        <div className="space-y-0.5">
                                            {[
                                                "Keyboard smash vibes",
                                                "Hybrid cabin plastic plate",
                                                "Handling Feedback and Revi...",
                                                "EZ Smart Park Revamp",
                                                "AI in UX Design",
                                                "Pace and Speed Calculation"
                                            ].map((chat, i) => (
                                                <button
                                                    key={i}
                                                    className="w-full text-left px-3 py-1.5 text-xs rounded-lg hover:bg-accent text-muted-foreground transition-colors truncate"
                                                >
                                                    {chat}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {isTablePage && (
                                    <div>
                                        <div className="px-3 mb-2 text-[10px] font-bold text-muted-foreground/50 uppercase tracking-widest">
                                            {t('categories') || 'Categories'}
                                        </div>
                                        <div className="space-y-0.5">
                                            {["Large Language Models", "Image Generation", "Audio & Speech", "Video Generation"].map((cat, i) => (
                                                <button
                                                    key={i}
                                                    className="w-full text-left px-3 py-1.5 text-xs rounded-lg hover:bg-accent text-muted-foreground transition-colors truncate"
                                                >
                                                    {cat}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="p-3 border-t border-border/10 space-y-1">
                        <Button
                            variant="ghost"
                            size={isSidebarOpen ? "default" : "icon"}
                            className={cn(
                                "w-full flex items-center transition-all duration-200",
                                isSidebarOpen ? "justify-start gap-3 h-10 px-3" : "justify-center h-10 px-0"
                            )}
                        >
                            <Settings className="w-5 h-5 shrink-0 text-muted-foreground" />
                            {isSidebarOpen && <span className="truncate text-sm font-medium animate-in fade-in duration-300">{t('settings')}</span>}
                        </Button>
                        <div className={cn(
                            "flex items-center hover:bg-accent rounded-lg transition-colors cursor-pointer",
                            isSidebarOpen ? "gap-3 px-3 py-2" : "justify-center p-2"
                        )}>
                            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center overflow-hidden shrink-0">
                                <User className="w-5 h-5" />
                            </div>
                            {isSidebarOpen && (
                                <div className="flex-1 min-w-0 animate-in fade-in duration-300">
                                    <div className="text-xs font-semibold truncate">{t('demoUser')}</div>
                                    <div className="text-[10px] text-muted-foreground truncate">{t('freePlan')}</div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </aside>
        </>
    )
}
