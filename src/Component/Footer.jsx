import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

const Footer = () => (
    <footer className="site-footer">
        <div className="footer-wrap footer-inner">
            <span className="footer-copy">© {new Date().getFullYear()} {profile.name} · Designed & built with React, Tailwind and Motion.</span>
            <div className="footer-links">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label={`${profile.name} on GitHub`}><Github size={15} /></a>
                {profile.linkedin && (
                    <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label={`${profile.name} on LinkedIn`}><Linkedin size={15} /></a>
                )}
                <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.name}`}><Mail size={15} /></a>
                <a className="back-to-top" href="#home">
                    Back to top <ArrowUp size={14} aria-hidden="true" />
                </a>
            </div>
        </div>
    </footer>
);

export default Footer;
