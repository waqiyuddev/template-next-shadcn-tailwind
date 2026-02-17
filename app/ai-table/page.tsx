"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
    Plus,
    Search,
    Settings,
    MoreVertical,
    User,
    PanelLeft,
    Share2,
    Database,
    Cpu,
    Zap,
    Globe,
    ExternalLink,
    ChevronDown,
    MessageSquare,
    Send,
    X,
    Mic,
    Image,
    Sparkles,
    Lightbulb,
    BookOpen,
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
import { useTranslation } from "@/context/language-context"
import { useChatPanel } from "@/context/chat-panel-context"

export default function AITablePage() {
    const { t } = useTranslation()
    const { toggleChatPanel, isChatPanelOpen } = useChatPanel()
    const [searchQuery, setSearchQuery] = useState("")

    const [models] = useState([
        { id: 1, name: "GPT-4o", provider: "OpenAI", context: "128k", category: "Language", status: "Active", latency: "Fast", cost: "$$$" },
        { id: 2, name: "Claude 3.5 Sonnet", provider: "Anthropic", context: "200k", category: "Language", status: "Active", latency: "Moderate", cost: "$$" },
        { id: 3, name: "Gemini 1.5 Pro", provider: "Google", context: "2M", category: "Multimodal", status: "Active", latency: "Fast", cost: "$$$" },
        { id: 4, name: "Llama 3.1 70B", provider: "Meta", context: "128k", category: "Open Source", status: "Beta", latency: "Fast", cost: "$" },
        { id: 5, name: "Mistral Large 2", provider: "Mistral", context: "128k", category: "Language", status: "Active", latency: "Moderate", cost: "$$" },
        { id: 6, name: "DALL-E 3", provider: "OpenAI", context: "N/A", category: "Image", status: "Active", latency: "Slow", cost: "$$" },
        { id: 7, name: "GPT-4 Turbo", provider: "OpenAI", context: "128k", category: "Language", status: "Active", latency: "Moderate", cost: "$$$" },
        { id: 8, name: "Claude 3 Opus", provider: "Anthropic", context: "200k", category: "Language", status: "Active", latency: "Slow", cost: "$$$" },
        { id: 9, name: "Claude 3 Haiku", provider: "Anthropic", context: "200k", category: "Language", status: "Active", latency: "Fast", cost: "$" },
        { id: 10, name: "Gemini 1.0 Pro", provider: "Google", context: "32k", category: "Language", status: "Active", latency: "Fast", cost: "$" },
        { id: 11, name: "Llama 3 8B", provider: "Meta", context: "8k", category: "Open Source", status: "Active", latency: "Fast", cost: "$" },
        { id: 12, name: "Mixtral 8x7B", provider: "Mistral", context: "32k", category: "Open Source", status: "Active", latency: "Moderate", cost: "$" },
        { id: 13, name: "Qwen 2.5 72B", provider: "Alibaba", context: "128k", category: "Open Source", status: "Active", latency: "Moderate", cost: "$$" },
        { id: 14, name: "Phi-3.5 Mini", provider: "Microsoft", context: "128k", category: "Language", status: "Active", latency: "Fast", cost: "$" },
        { id: 15, name: "Command R+", provider: "Cohere", context: "128k", category: "Language", status: "Active", latency: "Moderate", cost: "$$" },
        { id: 16, name: "DeepSeek V2", provider: "DeepSeek", context: "128k", category: "Language", status: "Active", latency: "Moderate", cost: "$" },
        { id: 17, name: "Stable Diffusion 3.5", provider: "Stability AI", context: "N/A", category: "Image", status: "Beta", latency: "Slow", cost: "$$" },
        { id: 18, name: "Sora", provider: "OpenAI", context: "N/A", category: "Video", status: "Alpha", latency: "Slow", cost: "$$$$" },
        { id: 19, name: "Whisper v3", provider: "OpenAI", context: "N/A", category: "Audio", status: "Active", latency: "Fast", cost: "$" },
        { id: 20, name: "Grok-1.5", provider: "xAI", context: "128k", category: "Language", status: "Active", latency: "Moderate", cost: "$$" },
    ])

    const filteredModels = models.filter(model =>
        model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        model.provider.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div className="flex h-full w-full bg-background text-foreground overflow-hidden">
            {/* MAIN CONTENT */}

            {/* MAIN CONTENT */}
            <main className="flex-1 flex flex-col min-w-0 h-full overflow-hidden transition-all duration-300">
                {/* STICKY HEADER SECTION */}
                <div className="flex-none bg-background/70 backdrop-blur-md border-b border-border/10">
                    <div className="max-w-6xl mx-auto px-8 py-6 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div>
                                <h1 className="text-2xl font-bold tracking-tight">{t('tableTitle')}</h1>
                                <p className="text-muted-foreground text-sm hidden sm:block">{t('tableDesc')}</p>
                            </div>
                        </div>
                        <Button
                            onClick={toggleChatPanel}
                            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 gap-2 transition-all duration-300"
                        >
                            <MessageSquare className="w-4 h-4" />
                            {isChatPanelOpen ? t('btnCloseChat') : t('btnAskAi')}
                        </Button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 sm:p-8 scrollbar-thin">
                    <div className="max-w-6xl mx-auto space-y-6">
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search models..."
                                className="h-10 w-full rounded-lg border bg-background/50 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm shadow-xl overflow-hidden">
                            <div className="overflow-x-auto scrollbar-thin">
                                <table className="w-full text-left border-collapse text-sm">
                                    <thead className="bg-muted/50 border-b border-border/10 font-semibold text-muted-foreground">
                                        <tr>
                                            <th className="px-6 py-4">{t('colModelName')}</th>
                                            <th className="px-6 py-4">{t('colProvider')}</th>
                                            <th className="px-6 py-4">{t('colContext')}</th>
                                            <th className="px-6 py-4">{t('colStatus')}</th>
                                            <th className="px-6 py-4 text-right">{t('colActions')}</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border/5">
                                        {filteredModels.map((model) => (
                                            <tr key={model.id} className="hover:bg-muted/30 transition-colors group">
                                                <td className="px-6 py-4 font-medium">{model.name}</td>
                                                <td className="px-6 py-4 text-muted-foreground">{model.provider}</td>
                                                <td className="px-6 py-4 text-muted-foreground">{model.context}</td>
                                                <td className="px-6 py-4">
                                                    <span className={cn(
                                                        "inline-flex items-center rounded-full px-2.2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                                                        model.status === "Active" ? "bg-green-500/10 text-green-500 ring-1 ring-green-500/20" :
                                                            model.status === "Beta" ? "bg-blue-500/10 text-blue-500 ring-1 ring-blue-500/20" :
                                                                "bg-purple-500/10 text-purple-500 ring-1 ring-purple-500/20"
                                                    )}>
                                                        {model.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-primary/10 hover:text-primary">
                                                        <MoreVertical className="h-4 w-4" />
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {filteredModels.length === 0 && (
                                <div className="p-12 text-center">
                                    <Database className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                                    <h3 className="text-lg font-medium">No models found</h3>
                                    <p className="text-muted-foreground text-sm">Try adjusting your search query.</p>
                                </div>
                            )}

                            <div className="px-6 py-4 border-t border-border/10 bg-muted/5 flex items-center justify-between text-xs text-muted-foreground">
                                <div>Showing {filteredModels.length} of {models.length} AI Models</div>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" className="h-7 px-2 text-[10px]" disabled>Prev</Button>
                                    <Button variant="outline" size="sm" className="h-7 px-2 text-[10px]" disabled>Next</Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
