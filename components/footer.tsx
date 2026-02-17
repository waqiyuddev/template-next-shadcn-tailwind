export default function Footer() {
    return (
        <footer className="border-t border-border/50">
            <div className="container mx-auto px-6 py-6 text-center text-sm text-muted-foreground">
                © {new Date().getFullYear()} · Q.ai · waqiyuddev
            </div>
        </footer>
    )
}