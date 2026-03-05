import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [location]);

    const navLinks = [
        { to: '/', label: 'Work' },
        { to: '/about', label: 'About' },
        { to: '/resume', label: 'Resume', external: true },
        {
            to: 'https://linkedin.com',
            label: 'LinkedIn',
            external: true,
        },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? 'bg-cream/90 backdrop-blur-md shadow-sm'
                    : 'bg-transparent'
                }`}
        >
            <div className="page-container flex items-center justify-between h-16 md:h-20">
                {/* Logo */}
                <Link
                    to="/"
                    className="font-display text-lg font-semibold tracking-tight text-dark hover:text-sage-500 transition-colors"
                >
                    Portfolio
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) =>
                        link.external ? (
                            <a
                                key={link.label}
                                href={link.to}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm font-medium text-muted hover:text-dark transition-colors link-underline"
                            >
                                {link.label}
                            </a>
                        ) : (
                            <Link
                                key={link.label}
                                to={link.to}
                                className={`text-sm font-medium transition-colors link-underline ${location.pathname === link.to
                                        ? 'text-dark'
                                        : 'text-muted hover:text-dark'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        )
                    )}
                </div>

                {/* Mobile Hamburger */}
                <button
                    className="md:hidden flex flex-col gap-1.5 p-2"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle navigation"
                >
                    <span
                        className={`block w-5 h-0.5 bg-dark transition-transform duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''
                            }`}
                    />
                    <span
                        className={`block w-5 h-0.5 bg-dark transition-opacity duration-300 ${mobileOpen ? 'opacity-0' : ''
                            }`}
                    />
                    <span
                        className={`block w-5 h-0.5 bg-dark transition-transform duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''
                            }`}
                    />
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden transition-all duration-300 overflow-hidden ${mobileOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="page-container pb-6 flex flex-col gap-4 bg-cream/95 backdrop-blur-md">
                    {navLinks.map((link) =>
                        link.external ? (
                            <a
                                key={link.label}
                                href={link.to}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm font-medium text-muted hover:text-dark transition-colors"
                            >
                                {link.label}
                            </a>
                        ) : (
                            <Link
                                key={link.label}
                                to={link.to}
                                className={`text-sm font-medium transition-colors ${location.pathname === link.to ? 'text-dark' : 'text-muted hover:text-dark'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        )
                    )}
                </div>
            </div>
        </nav>
    );
}
