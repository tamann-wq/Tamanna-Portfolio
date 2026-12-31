import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import DotCanvas from './Component/Dots/DotCanvas';
import Section from './Component/Dots/Section';
import WhatsAppForm from './Component/Dots/WhatsAppForm';
import { headlineSkills, path, profile, work } from './data/profile';

const slug = (title) => title.toLowerCase().replace(/\W+/g, '-');

const sections = [
  { id: 'home', label: 'Intro', shape: 'name', background: '#FFFFFF' },
  { id: 'about', label: 'About', shape: 'portrait', background: '#FFF1E4' },
  { id: 'skills', label: 'Skills', shape: 'atom', background: '#E9F6FF' },
  ...work.map(({ title, shape, background }) => ({ id: slug(title), label: title, shape, background })),
  { id: 'path', label: 'Path', shape: 'climb', background: '#FFF6D9' },
  { id: 'contact', label: 'Contact', shape: 'envelope', background: '#1B1464', dark: true },
];
const shapes = sections.map(({ shape }) => shape);
const workIds = work.map(({ title }) => slug(title));
const navLinks = [
  { label: 'Skills', id: 'skills' },
  { label: 'Work', id: workIds[0] },
  { label: 'Path', id: 'path' },
  { label: 'Contact', id: 'contact' },
];

const useActiveSection = () => {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.55;
      const index = sections.findIndex(({ id }) => document.getElementById(id).getBoundingClientRect().bottom > line);
      setActive(index < 0 ? sections.length - 1 : index);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return active;
};

const external = { target: '_blank', rel: 'noreferrer' };

function App() {
  const active = useActiveSection();
  const current = sections[active];

  useEffect(() => {
    document.body.style.setProperty('--bg', current.background);
    document.body.classList.toggle('is-dark', Boolean(current.dark));
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', current.background);
  }, [current]);

  const isCurrent = (id) => id === current.id || (id === workIds[0] && workIds.includes(current.id));

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#about">Skip to content</a>
      <DotCanvas shapes={shapes} active={active} />

      <header className="site-nav">
        <a className="site-name" href="#home">{profile.name}</a>
        <nav aria-label="Main">
          {navLinks.map(({ label, id }) => (
            <a key={id} href={`#${id}`} aria-current={isCurrent(id) ? 'true' : undefined}>{label}</a>
          ))}
        </nav>
      </header>

      <main>
        <Section id="home" className="panel-intro">
          <h1><span className="visually-hidden">{profile.name}: </span>Frontend developer who makes the web move</h1>
          <p>Sweep through the dots, tap to burst them, then scroll.</p>
        </Section>

        <Section id="about">
          <h2>Hello, I’m {profile.firstName}</h2>
          <p>I build React interfaces, and a mathematics degree shapes how I solve problems. I’m in Bengaluru and available immediately.</p>
          <a className="btn" href={profile.resume} download>Download resume</a>
        </Section>

        <Section id="skills">
          <h2>React is at the centre</h2>
          <ul className="skill-list">
            {headlineSkills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </Section>

        {work.map(({ title, description, stack, url, linkLabel, image }) => (
          <Section id={slug(title)} key={title}>
            <h2>{title}</h2>
            <p>{description}</p>
            <p className="stack">{stack}</p>
            {url && <a className="text-link" href={url} {...external}>{linkLabel}</a>}
            {image && (
              <a className="shot" href={url} {...external} tabIndex={-1} aria-hidden="true">
                <img src={image} alt="" width="1000" height="625" loading="lazy" />
              </a>
            )}
          </Section>
        ))}

        <Section id="path">
          <h2>Still climbing</h2>
          <ol className="path-list">
            {path.map(({ title, detail }) => <li key={title}><strong>{title}</strong>{detail}</li>)}
          </ol>
        </Section>

        <Section id="contact" className="panel-contact">
          <h2>Say hello</h2>
          <p>I’m looking for frontend and React Native roles.</p>
          <WhatsAppForm />
          <div className="contact-links">
            <a className="text-link" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="text-link" href={`https://wa.me/${profile.whatsapp}`} {...external}>WhatsApp</a>
            <a className="text-link" href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
            <a className="text-link" href={profile.github} {...external}>GitHub</a>
            {profile.linkedin && <a className="text-link" href={profile.linkedin} {...external}>LinkedIn</a>}
          </div>
        </Section>
      </main>

      <nav className="section-dots" aria-label="Sections">
        {sections.map(({ id, label }, i) => (
          <a key={id} href={`#${id}`} aria-label={label} title={label} aria-current={i === active ? 'true' : undefined} />
        ))}
      </nav>
    </MotionConfig>
  );
}

export default App;
