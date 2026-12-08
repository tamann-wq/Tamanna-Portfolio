import { createElement } from 'react';
import { skillGroups } from '../data/profile';
import { icons } from './icons';
import { Reveal, SectionHeading } from './ui';

const marquee = skillGroups.flatMap((group) => group.skills);

const SkillsSection = () => (
    <section className="section" id="skills">
        <div className="section-wrap">
            <SectionHeading index="02" kicker="Skills" title="A frontend core, with full-stack range">
                Deepest in React and modern JavaScript — comfortable across mobile, APIs, cloud auth and delivery pipelines.
            </SectionHeading>
        </div>

        <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
                {[...marquee, ...marquee].map((skill, i) => <span key={`${skill}-${i}`}>{skill}</span>)}
            </div>
        </div>

        <div className="section-wrap">
            <div className="skills-grid">
                {skillGroups.map(({ title, icon, skills, featured }, i) => (
                    <Reveal className={`surface-card skill-card${featured ? ' is-featured' : ''}`} key={title} delay={i * 0.05}>
                        <div className="skill-card-head">
                            <div className="card-icon">{createElement(icons[icon], { size: 18, 'aria-hidden': true })}</div>
                            <h3>{title}</h3>
                            {featured && <span className="pill pill-accent">Primary focus</span>}
                        </div>
                        <ul className="skill-tags">
                            {skills.map((skill) => <li className="skill-tag" key={skill}>{skill}</li>)}
                        </ul>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);

export default SkillsSection;
