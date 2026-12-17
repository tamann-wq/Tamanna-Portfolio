import { motion as Motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { coreStack, profile, stats } from '../../data/profile';
import { CopyButton } from '../ui';

const rise = (delay) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const HeroSection = () => (
    <section className="hero" id="home">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="hero-wrap hero-grid">
            <div>
                <Motion.div className="eyebrow" {...rise(0)}>
                    <span className="availability-dot" aria-hidden="true" />
                    Open to collaborate · {profile.availability}
                </Motion.div>

                <Motion.p className="hero-hello" {...rise(0.05)}>
                    Hi, I’m {profile.name} — {profile.role}
                </Motion.p>

                <Motion.h1 {...rise(0.1)}>
                    I build <span className="gradient-text">fast, responsive</span> React interfaces that feel effortless to use.
                </Motion.h1>

                <Motion.p className="hero-copy" {...rise(0.18)}>
                    {profile.summary}
                </Motion.p>

                <Motion.ul className="stack-row" aria-label="Core stack" {...rise(0.24)}>
                    {coreStack.map((tech) => <li key={tech}>{tech}</li>)}
                </Motion.ul>

                <Motion.div className="hero-cta" {...rise(0.3)}>
                    <a className="button button-primary" href="#projects">
                        View my work <ArrowDownRight size={16} aria-hidden="true" />
                    </a>
                    <a className="button button-secondary" href={profile.resume} download>
                        <Download size={15} aria-hidden="true" /> Download resume
                    </a>
                    <CopyButton value={profile.email} className="button button-ghost" />
                </Motion.div>

                <Motion.div className="social-row" {...rise(0.36)}>
                    <a className="social-link" href={profile.github} target="_blank" rel="noreferrer">
                        <Github size={15} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                    {profile.linkedin && (
                        <a className="social-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                            <Linkedin size={15} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                    )}
                    <span className="social-link is-static">
                        <MapPin size={15} aria-hidden="true" /> {profile.location}
                    </span>
                </Motion.div>
            </div>

            <Motion.div
                className="portrait-wrap"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
                <div className="portrait-glow" aria-hidden="true" />
                <div className="portrait-frame">
                    <img src={profile.portrait} alt={`Portrait of ${profile.name}`} width="360" height="400" fetchpriority="high" />
                </div>

                <div className="float-card code-card" aria-hidden="true">
                    <div className="code-dots"><i /><i /><i /></div>
                    <pre>
                        <span className="tok-k">const</span> <span className="tok-v">tamanna</span> = {'{'}{'\n'}
                        {'  '}role: <span className="tok-s">'Frontend Dev'</span>,{'\n'}
                        {'  '}stack: [<span className="tok-s">'React'</span>, <span className="tok-s">'TS'</span>],{'\n'}
                        {'  '}joining: <span className="tok-s">'Immediately'</span>,{'\n'}
                        {'}'};
                    </pre>
                </div>

                <div className="float-card status-card">
                    <span className="availability-dot" aria-hidden="true" />
                    <div>
                        <strong>Available immediately</strong>
                        <span>{profile.openTo}</span>
                    </div>
                </div>
            </Motion.div>
        </div>

        <div className="hero-wrap">
            <Motion.dl className="stats-bar" {...rise(0.45)}>
                {stats.map(({ value, label }) => (
                    <div className="stat" key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </div>
                ))}
            </Motion.dl>
        </div>
    </section>
);

export default HeroSection;
