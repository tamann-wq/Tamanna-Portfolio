import { useEffect, useState } from 'react';
import { motion as Motion, useScroll, useSpring } from 'motion/react';
import { Download, Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data/profile';

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [active, setActive] = useState('');
    const [scrolled, setScrolled] = useState(false);
    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: '-45% 0px -50% 0px' },
        );
        ['home', ...navLinks.map((link) => link.id)].forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => {
            window.removeEventListener('scroll', onScroll);
            observer.disconnect();
        };
    }, []);

    return (
        <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
            <Motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
            <div className="nav-wrap">
                <a className="brand" href="#home" aria-label={`${profile.name}, back to top`} onClick={() => setMenuOpen(false)}>
                    <span className="brand-mark" aria-hidden="true">{profile.initials}</span>
                    <span>
                        <span className="brand-name">{profile.name}</span>
                        <span className="brand-role">{profile.role}</span>
                    </span>
                </a>

                <nav className="nav-links" id="primary-navigation" aria-label="Main navigation" data-open={menuOpen}>
                    {navLinks.map(({ id, label }) => (
                        <a
                            className="nav-link"
                            key={id}
                            href={`#${id}`}
                            aria-current={active === id ? 'true' : undefined}
                            onClick={() => setMenuOpen(false)}
                        >
                            {label}
                        </a>
                    ))}
                </nav>

                <div className="nav-actions">
                    <a className="button button-primary button-sm" href={profile.resume} download>
                        <Download size={15} aria-hidden="true" />
                        <span>Resume</span>
                    </a>
                    <button
                        className="menu-toggle"
                        type="button"
                        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={menuOpen}
                        aria-controls="primary-navigation"
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
