export default function Footer() {
    return (
        <footer className="border-t border-sage-100 bg-cream">
            <div className="page-container py-10 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-sm text-muted">
                    © {new Date().getFullYear()} · Designed & built with care
                </p>
                <div className="flex items-center gap-6">
                    <a
                        href="mailto:hello@example.com"
                        className="text-sm text-muted hover:text-dark transition-colors link-underline"
                    >
                        Email
                    </a>
                    <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted hover:text-dark transition-colors link-underline"
                    >
                        LinkedIn
                    </a>
                </div>
            </div>
        </footer>
    );
}
