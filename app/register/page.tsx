"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Github } from "lucide-react"
import { useTranslation } from "@/context/language-context"

export default function RegisterPage() {
    const { t } = useTranslation()

    return (
        <main className="min-h-screen bg-gradient-soft flex flex-col items-center justify-center p-6 bg-background text-foreground">
            <div className="w-full max-w-md animate-in fade-in zoom-in duration-500">
                {/* LOGO / HEADER */}
                <div className="text-center mb-10">
                    <Link href="/" className="inline-block">
                        <h1 className="text-3xl font-bold tracking-tight text-primary">
                            {t('logo')}
                        </h1>
                    </Link>
                    <p className="mt-2 text-muted-foreground">{t('registerTitle')}</p>
                </div>

                {/* REGISTER CARD */}
                <div className="rounded-2xl border bg-background/60 p-8 backdrop-blur shadow-xl border-border/50">
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium">
                                {t('fullName')}
                            </label>
                            <input
                                id="name"
                                type="text"
                                placeholder={t('fullNamePlaceholder')}
                                className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium">
                                {t('emailAddress')}
                            </label>
                            <input
                                id="email"
                                type="email"
                                placeholder={t('emailPlaceholder')}
                                className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="password" className="text-sm font-medium">
                                {t('password')}
                            </label>
                            <input
                                id="password"
                                type="password"
                                placeholder={t('passwordPlaceholder')}
                                className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all"
                                required
                            />
                        </div>

                        <Button className="w-full h-11" size="lg">
                            {t('createAccountBtn')}
                        </Button>
                    </form>

                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-border/50"></span>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background/0 px-2 text-muted-foreground backdrop-blur-sm">
                                {t('orSignUpWith')}
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Button variant="outline" className="h-11">
                            <Github className="mr-2 h-4 w-4" />
                            GitHub
                        </Button>
                        <Button variant="outline" className="h-11">
                            <svg
                                className="mr-2 h-4 w-4 text-[#4285F4]"
                                aria-hidden="true"
                                focusable="false"
                                data-prefix="fab"
                                data-icon="google"
                                role="img"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 488 512"
                            >
                                <path
                                    fill="currentColor"
                                    d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"
                                ></path>
                            </svg>
                            Google
                        </Button>
                    </div>
                </div>

                {/* FOOTER LINKS */}
                <p className="mt-8 text-center text-sm text-muted-foreground">
                    {t('alreadyHaveAccount')}{" "}
                    <Link href="/login" className="font-medium text-primary hover:underline">
                        {t('signInLink')}
                    </Link>
                </p>
            </div>
        </main>
    )
}
