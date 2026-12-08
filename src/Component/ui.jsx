import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy } from 'lucide-react';

export const Reveal = ({ children, delay = 0, className, as = 'div', ...rest }) => {
    const Tag = motion[as];
    return (
        <Tag
            className={className}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
            {...rest}
        >
            {children}
        </Tag>
    );
};

export const SectionHeading = ({ index, kicker, title, children }) => (
    <Reveal className="section-heading">
        <span className="section-kicker">
            <span className="section-index">{index}</span> {kicker}
        </span>
        <h2>{title}</h2>
        {children && <p>{children}</p>}
    </Reveal>
);

export const CopyButton = ({ value, label = 'Copy email', className = 'button button-secondary' }) => {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${value}`;
        }
    };

    return (
        <button type="button" className={className} onClick={copy} aria-live="polite">
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {copied ? 'Copied!' : label}
        </button>
    );
};
