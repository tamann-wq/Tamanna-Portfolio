import { createElement } from 'react';
import { BriefcaseBusiness, CalendarCheck, Download, GraduationCap, Mail, MapPin, Target } from 'lucide-react';
import { education, profile } from '../data/profile';
import { CopyButton, Reveal, SectionHeading } from './ui';

const snapshot = [
    { icon: Target, label: 'Looking for', value: profile.seeking },
    { icon: CalendarCheck, label: 'Availability', value: `${profile.availability} · Notice period ends 20 Dec` },
    { icon: MapPin, label: 'Location', value: `${profile.location} · ${profile.openTo}` },
    { icon: BriefcaseBusiness, label: 'Experience', value: '6-month Frontend Developer internship, Code Fusion Infotech' },
];

const AboutSection = () => (
    <section className="section section-muted" id="about">
        <div className="section-wrap">
            <SectionHeading index="01" kicker="About me" title="Curious by nature. Thoughtful in how I build.">
                A developer who pairs a mathematician’s problem-solving with a designer’s eye for the people using the product.
            </SectionHeading>

            <div className="about-grid">
                <Reveal className="about-story">
                    <p className="lead">
                        What began as curiosity about how websites work turned into a
                        habit of shipping — personal projects, a live client website, and a six-month frontend internship at
                        Code Fusion Infotech.
                    </p>
                    <p>
                        I enjoy the whole frontend craft: turning a design into clean, reusable React components, making layouts
                        hold up on every screen size, and wiring the UI to real APIs with proper authentication. Along the way I’ve
                        also worked across React Native, FastAPI, Docker and CI/CD — so I understand what happens beyond the browser.
                    </p>
                    <p>
                        My B.Sc. in Mathematics trained me to break problems down carefully and reason about edge cases. I’m now
                        pursuing an MCA while looking for a team where I can contribute from day one and keep growing fast.
                    </p>

                    <div className="education-list">
                        {education.map(({ degree, school, detail, period }) => (
                            <div className="education-item" key={degree}>
                                <div className="card-icon"><GraduationCap size={18} aria-hidden="true" /></div>
                                <div>
                                    <h3>{degree}</h3>
                                    <p>{school} · {detail}</p>
                                </div>
                                <span className="pill">{period}</span>
                            </div>
                        ))}
                    </div>
                </Reveal>

                <Reveal as="aside" className="surface-card snapshot-card" delay={0.1} aria-labelledby="snapshot-title">
                    <div className="snapshot-head">
                        <span className="snapshot-tag">For recruiters</span>
                        <h3 id="snapshot-title">Quick snapshot</h3>
                        <p>Everything you need in 10 seconds.</p>
                    </div>
                    <dl className="snapshot-list">
                        {snapshot.map(({ icon, label, value }) => (
                            <div className="snapshot-row" key={label}>
                                <dt>{createElement(icon, { size: 15, 'aria-hidden': true })} {label}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                    <div className="snapshot-actions">
                        <a className="button button-primary" href={profile.resume} download>
                            <Download size={15} aria-hidden="true" /> Resume (PDF)
                        </a>
                        <a className="button button-secondary" href={`mailto:${profile.email}?subject=Opportunity%20for%20Tamanna`}>
                            <Mail size={15} aria-hidden="true" /> Email
                        </a>
                        <CopyButton value={profile.email} className="button button-ghost" />
                    </div>
                </Reveal>
            </div>
        </div>
    </section>
);

export default AboutSection;
