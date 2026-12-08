import { createElement } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Globe2 } from 'lucide-react';
import { liveSites, profile, projects } from '../data/profile';
import { icons } from './icons';
import { Reveal, SectionHeading } from './ui';

const domainOf = (url) => new URL(url).hostname.replace(/^www\./, '');

const Portfolio = () => (
    <section className="section" id="projects">
        <div className="section-wrap">
            <SectionHeading index="04" kicker="Projects" title="Things I’ve designed, built and shipped">
                From full-stack apps with real authentication to a client website that is live today.
            </SectionHeading>

            <div className="projects-grid">
                {projects.map(({ title, tagline, description, highlights, icon, accent, stack }, i) => (
                    <Reveal as="article" className="surface-card project-card" key={title} delay={(i % 2) * 0.08} style={{ '--card-accent': accent }}>
                        <div className="project-preview" aria-hidden="true">
                            <span className="project-number">{String(i + 1).padStart(2, '0')}</span>
                            <div className="project-icon">{createElement(icons[icon], { size: 30 })}</div>
                        </div>
                        <div className="project-content">
                            <span className="project-tagline">{tagline}</span>
                            <h3>{title}</h3>
                            <p>{description}</p>
                            <ul className="project-highlights">
                                {highlights.map((item) => (
                                    <li key={item}><CheckCircle2 size={14} aria-hidden="true" /> {item}</li>
                                ))}
                            </ul>
                            <ul className="tag-row" aria-label="Technologies used">
                                {stack.map((tech) => <li className="tech-badge" key={tech}>{tech}</li>)}
                            </ul>
                        </div>
                    </Reveal>
                ))}
            </div>

            <Reveal className="live-band">
                <div className="live-band-head">
                    <div>
                        <span className="snapshot-tag"><span className="availability-dot" aria-hidden="true" /> Live in production</span>
                        <h3><Globe2 size={18} className="inline-icon" aria-hidden="true" /> A client website you can visit right now</h3>
                    </div>
                    <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
                        <Github size={14} aria-hidden="true" /> More on GitHub <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                </div>
                <div className="client-grid">
                    {liveSites.map(({ title, category, description, url }) => (
                        <a className="surface-card live-card" key={title} href={url} target="_blank" rel="noreferrer">
                            <span className="pill">{category}</span>
                            <h4>{title}</h4>
                            <p>{description}</p>
                            <span className="text-link">
                                {domainOf(url)} <ArrowUpRight size={13} aria-hidden="true" />
                            </span>
                        </a>
                    ))}
                </div>
            </Reveal>
        </div>
    </section>
);

export default Portfolio;
