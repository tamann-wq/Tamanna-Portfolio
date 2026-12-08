import { BriefcaseBusiness, CalendarDays, MapPin } from 'lucide-react';
import { experience } from '../data/profile';
import { Reveal, SectionHeading } from './ui';

const ExperienceSection = () => (
    <section className="section section-muted" id="experience">
        <div className="section-wrap">
            <SectionHeading index="03" kicker="Experience" title="Where I’ve grown as a developer">
                Professional frontend work on a team, backed by hands-on projects of my own.
            </SectionHeading>

            <ol className="timeline">
                {experience.map(({ role, company, type, location, period, points, stack }, i) => (
                    <Reveal as="li" className="timeline-entry" key={role} delay={i * 0.08}>
                        <article className="surface-card timeline-card">
                            <div className="timeline-top">
                                <div>
                                    <h3>{role}</h3>
                                    <div className="company">{company}</div>
                                </div>
                                <span className="timeline-date"><CalendarDays size={13} aria-hidden="true" /> {period}</span>
                            </div>
                            <div className="timeline-meta">
                                <span><BriefcaseBusiness size={13} aria-hidden="true" /> {type}</span>
                                <span><MapPin size={13} aria-hidden="true" /> {location}</span>
                            </div>
                            <ul className="timeline-points">
                                {points.map((point) => <li key={point}>{point}</li>)}
                            </ul>
                            <ul className="tag-row" aria-label="Technologies used">
                                {stack.map((tech) => <li className="tech-badge" key={tech}>{tech}</li>)}
                            </ul>
                        </article>
                    </Reveal>
                ))}
            </ol>
        </div>
    </section>
);

export default ExperienceSection;
