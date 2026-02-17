"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu"
import { Sun, Moon, CloudMoon, ChevronDown, Palette, MoreVertical, LogIn, UserPlus, Globe, PanelLeft } from "lucide-react"

import { useTranslation } from "@/context/language-context"
import { useAccent, AccentColor } from "@/context/accent-context"
import { useSidebar } from "@/context/sidebar-context"

const ACCENT_COLORS: { id: AccentColor; hex: string }[] = [
    { id: "slate", hex: "#18181b" },
    { id: "pink", hex: "#db2777" },
    { id: "blue", hex: "#2563eb" },
    { id: "indigo", hex: "#4f46e5" },
    { id: "amber", hex: "#d97706" },
    { id: "rose", hex: "#e11d48" },
    { id: "emerald", hex: "#059669" },
]

export default function Header() {
    const pathname = usePathname()
    const { setTheme, theme } = useTheme()
    const { language, setLanguage, t } = useTranslation()
    const { accent, setAccent } = useAccent()
    const { isSidebarOpen, toggleSidebar } = useSidebar()
    const [mounted, setMounted] = useState(false)

    // Only show sidebar toggle on pages that have sidebar
    const shouldShowSidebar = pathname === "/ai-chat" || pathname === "/ai-table"

    useEffect(() => {
        setMounted(true)
    }, [])

    const getThemeIcon = () => {
        if (!mounted) return <Sun className="w-4 h-4" />
        switch (theme) {
            case "light": return <Sun className="w-4 h-4 text-orange-500" />
            case "dim": return <CloudMoon className="w-4 h-4 text-blue-400" />
            case "dark": return <Moon className="w-4 h-4 text-purple-400" />
            default: return <Sun className="w-4 h-4" />
        }
    }

    const currentAccent = ACCENT_COLORS.find(c => c.id === accent) || ACCENT_COLORS[0]

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/70 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                {/* Left: Toggle Button (on sidebar pages) + Logo */}
                <div className="flex items-center gap-3">
                    {shouldShowSidebar && !isSidebarOpen && (
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleSidebar}
                            className="sm:hidden h-9 w-9 text-muted-foreground"
                        >
                            <PanelLeft className="w-5 h-5" />
                        </Button>
                    )}
                    <Link href="/" className="flex items-center gap-2 font-medium">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                            Q
                        </div>
                        <span>{t('logo')}</span>
                    </Link>
                </div>

                {/* Actions */}
                {/* Actions - Desktop */}
                <div className="hidden lg:flex items-center gap-3">
                    {/* Accent Switcher */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className="gap-2 px-3 border-border/50">
                                <Palette className="w-3.5 h-3.5 text-muted-foreground" />
                                <div
                                    className="w-3 h-3 rounded-full border border-black/10 shadow-sm"
                                    style={{ backgroundColor: currentAccent.hex }}
                                />
                                <span className="capitalize">{t(accent as any)}</span>
                                <ChevronDown className="w-3.5 h-3.5 text-muted-foreground ml-1" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="p-1 min-w-[140px]">
                            <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground/70 uppercase tracking-wider">
                                {t('accent')}
                            </div>
                            {ACCENT_COLORS.map((color) => (
                                <DropdownMenuItem
                                    key={color.id}
                                    onClick={() => setAccent(color.id)}
                                    className="gap-3 cursor-pointer py-2"
                                >
                                    <div
                                        className="w-3.5 h-3.5 rounded-full border border-black/10 shadow-sm"
                                        style={{ backgroundColor: color.hex }}
                                    />
                                    <span className="text-sm font-medium">{t(color.id as any)}</span>
                                    {accent === color.id && (
                                        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                                    )}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className="gap-2 px-3 border-border/50">
                                {getThemeIcon()}
                                <span className="capitalize">{mounted ? t(theme as any) : t('theme')}</span>
                                <ChevronDown className="w-3.5 h-3.5 text-muted-foreground ml-1" />
                            </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end" className="p-1 min-w-[100px]">
                            <DropdownMenuItem onClick={() => setTheme("light")} className="gap-2">
                                <Sun className="w-4 h-4 text-orange-500" />
                                {t('light')}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setTheme("dim")} className="gap-2">
                                <CloudMoon className="w-4 h-4 text-blue-400" />
                                {t('dim')}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setTheme("dark")} className="gap-2">
                                <Moon className="w-4 h-4 text-purple-400" />
                                {t('dark')}
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className="gap-2 px-3 border-border/50">
                                <span className={`fi fi-${language === 'en' ? 'gb' : 'my'} rounded-sm shadow-sm scale-110`} />
                                <span className="text-xs font-medium">
                                    {language === "en" ? t('english') : t('malay')}
                                </span>
                                <ChevronDown className="w-3 h-3 text-muted-foreground opacity-50" />
                            </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end" className="p-1 min-w-[120px]">
                            <DropdownMenuItem onClick={() => setLanguage("en")} className="gap-2 text-xs py-1.5 cursor-pointer">
                                <span className="fi fi-gb rounded-sm shadow-sm" />
                                {t('englishLabel')}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setLanguage("ms")} className="gap-2 text-xs py-1.5 cursor-pointer">
                                <span className="fi fi-my rounded-sm shadow-sm" />
                                {t('malayLabel')}
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <Button variant="outline" size="sm" asChild>
                        <Link href="/login">{t('login')}</Link>
                    </Button>

                    <Button size="sm" asChild>
                        <Link href="/register">{t('signUp')}</Link>
                    </Button>
                </div>

                {/* Actions - Mobile */}
                <div className="flex lg:hidden items-center gap-2">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="icon" className="h-9 w-9 rounded-full border-border/50">
                                <MoreVertical className="w-4 h-4 text-muted-foreground" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56 p-2">
                            {/* Accent Submenu */}
                            <DropdownMenuSub>
                                <DropdownMenuSubTrigger className="gap-3 py-2.5">
                                    <Palette className="w-4 h-4 text-muted-foreground" />
                                    <div className="flex items-center gap-2 flex-1">
                                        <span className="font-medium">{t('accent')}</span>
                                        <div className="w-2.5 h-2.5 rounded-full border border-black/10" style={{ backgroundColor: currentAccent.hex }} />
                                    </div>
                                </DropdownMenuSubTrigger>
                                <DropdownMenuSubContent className="p-1 min-w-[140px]">
                                    {ACCENT_COLORS.map((color) => (
                                        <DropdownMenuItem
                                            key={color.id}
                                            onClick={() => setAccent(color.id)}
                                            className="gap-3 cursor-pointer py-2"
                                        >
                                            <div className="w-3.5 h-3.5 rounded-full border border-black/10" style={{ backgroundColor: color.hex }} />
                                            <span className="text-sm font-medium">{t(color.id as any)}</span>
                                            {accent === color.id && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />}
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuSubContent>
                            </DropdownMenuSub>

                            {/* Theme Submenu */}
                            <DropdownMenuSub>
                                <DropdownMenuSubTrigger className="gap-3 py-2.5">
                                    {getThemeIcon()}
                                    <span className="font-medium flex-1">{t('theme')}</span>
                                </DropdownMenuSubTrigger>
                                <DropdownMenuSubContent className="p-1 min-w-[120px]">
                                    <DropdownMenuItem onClick={() => setTheme("light")} className="gap-2 py-2">
                                        <Sun className="w-4 h-4 text-orange-500" /> {t('light')}
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setTheme("dim")} className="gap-2 py-2">
                                        <CloudMoon className="w-4 h-4 text-blue-400" /> {t('dim')}
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setTheme("dark")} className="gap-2 py-2">
                                        <Moon className="w-4 h-4 text-purple-400" /> {t('dark')}
                                    </DropdownMenuItem>
                                </DropdownMenuSubContent>
                            </DropdownMenuSub>

                            {/* Language Submenu */}
                            <DropdownMenuSub>
                                <DropdownMenuSubTrigger className="gap-3 py-2.5">
                                    <Globe className="w-4 h-4 text-muted-foreground" />
                                    <span className="font-medium flex-1">{t('language')}</span>
                                </DropdownMenuSubTrigger>
                                <DropdownMenuSubContent className="p-1 min-w-[140px]">
                                    <DropdownMenuItem onClick={() => setLanguage("en")} className="gap-3 py-2">
                                        <span className="fi fi-gb rounded-sm scale-110" /> {t('english')}
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setLanguage("ms")} className="gap-3 py-2">
                                        <span className="fi fi-my rounded-sm scale-110" /> {t('malay')}
                                    </DropdownMenuItem>
                                </DropdownMenuSubContent>
                            </DropdownMenuSub>

                            <DropdownMenuSeparator className="my-2" />

                            <DropdownMenuItem asChild className="py-2.5">
                                <Link href="/login" className="flex items-center gap-3 w-full">
                                    <LogIn className="w-4 h-4 text-muted-foreground" />
                                    <span className="font-medium">{t('login')}</span>
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild className="py-2.5">
                                <Link href="/register" className="flex items-center gap-3 w-full">
                                    <UserPlus className="w-4 h-4 text-muted-foreground" />
                                    <span className="font-medium">{t('signUp')}</span>
                                </Link>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    )
}
