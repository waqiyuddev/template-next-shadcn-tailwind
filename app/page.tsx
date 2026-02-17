"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import Footer from "@/components/footer"
import { useTranslation } from "@/context/language-context"

export default function HomePage() {
  const { t } = useTranslation()

  return (
    <main className="min-h-screen bg-gradient-soft text-foreground">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-6 py-36 text-center">
          <h1 className="mb-6 text-6xl font-bold tracking-tight leading-tight sm:text-7xl">
            {t('heroTitle')} <br />
            <span className="text-primary tracking-tighter">
              {t('heroSubtitle')}
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground/80 leading-relaxed">
            {t('heroDescription')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" className="h-12 px-8 rounded-full shadow-lg shadow-primary/20 active:scale-95 transition-all bg-primary text-primary-foreground" asChild>
              <Link href="/ai-chat">{t('btnStartChat')}</Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 rounded-full border-border/50 hover:bg-background/80 active:scale-95 transition-all" asChild>
              <Link href="/ai-table">{t('btnAiTable')}</Link>
            </Button>
            <Button size="lg" variant="ghost" className="h-12 px-8 rounded-full active:scale-95 transition-all">
              {t('btnViewDemo')}
            </Button>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="container mx-auto px-6 py-24 border-t border-border/10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 text-center sm:text-left">
          <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all duration-300">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 group-hover:scale-110 transition-transform">
              <span className="text-xl">✨</span>
            </div>
            <h3 className="mb-3 text-xl font-semibold">{t('feat1Title')}</h3>
            <p className="text-muted-foreground leading-relaxed">
              {t('feat1Desc')}
            </p>
          </div>
          <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all duration-300">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 group-hover:scale-110 transition-transform">
              <span className="text-xl">🛠️</span>
            </div>
            <h3 className="mb-3 text-xl font-semibold">{t('feat2Title')}</h3>
            <p className="text-muted-foreground leading-relaxed">
              {t('feat2Desc')}
            </p>
          </div>
          <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all duration-300">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 group-hover:scale-110 transition-transform">
              <span className="text-xl">🔒</span>
            </div>
            <h3 className="mb-3 text-xl font-semibold">{t('feat3Title')}</h3>
            <p className="text-muted-foreground leading-relaxed">
              {t('feat3Desc')}
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
