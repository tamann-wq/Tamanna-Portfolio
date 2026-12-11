import { useState } from 'react';
import { ArrowUpRight, Download, Github, Linkedin, MapPin, Phone, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { CopyButton, Reveal, SectionHeading } from './ui';

const initialForm = { name: '', email: '', company: '', message: '' };

const Contact = () => {
    const [formData, setFormData] = useState(initialForm);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const message = [
            `Name: ${formData.name}`,
            `Email: ${formData.email}`,
            formData.company ? `Company: ${formData.company}` : '',
            `Message: ${formData.message}`,
        ].filter(Boolean).join('\n');

        window.open(`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
        setFormData(initialForm);
    };

    return (
        <section className="section section-muted" id="contact">
            <div className="section-wrap">
                <SectionHeading index="05" kicker="Contact" title="Hiring for a frontend role? Let’s talk.">
                    My notice period ends on 20 Dec 2026, so I can join right after — and I usually reply within a day.
                </SectionHeading>

                <div className="contact-grid">
                    <Reveal as="article" className="surface-card contact-card contact-cta">
                        <h3>Reach me directly</h3>
                        <p className="form-note">Email is the fastest way to reach me about roles, interviews or projects.</p>

                        <a className="contact-email" href={`mailto:${profile.email}?subject=Opportunity%20for%20Tamanna`}>
                            {profile.email} <ArrowUpRight size={18} aria-hidden="true" />
                        </a>

                        <div className="contact-methods">
                            <a className="contact-method" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
                                <div className="card-icon"><Phone size={17} aria-hidden="true" /></div>
                                <div><span>Phone</span>{profile.phone}</div>
                            </a>
                            <div className="contact-method">
                                <div className="card-icon"><MapPin size={17} aria-hidden="true" /></div>
                                <div><span>Location</span>{profile.location}</div>
                            </div>
                            <a className="contact-method" href={profile.github} target="_blank" rel="noreferrer">
                                <div className="card-icon"><Github size={17} aria-hidden="true" /></div>
                                <div><span>GitHub</span>github.com/{profile.githubHandle}</div>
                            </a>
                            {profile.linkedin && (
                                <a className="contact-method" href={profile.linkedin} target="_blank" rel="noreferrer">
                                    <div className="card-icon"><Linkedin size={17} aria-hidden="true" /></div>
                                    <div><span>LinkedIn</span>View profile</div>
                                </a>
                            )}
                        </div>

                        <div className="hero-cta">
                            <a className="button button-primary" href={profile.resume} download>
                                <Download size={15} aria-hidden="true" /> Download resume
                            </a>
                            <CopyButton value={profile.email} />
                        </div>
                    </Reveal>

                    <Reveal as="article" className="surface-card contact-card" delay={0.1}>
                        <h3>Send a quick message</h3>
                        <p className="form-note">Submitting opens WhatsApp with your message ready to send.</p>
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="field-row">
                                <div className="field">
                                    <label htmlFor="contact-name">Your name</label>
                                    <input id="contact-name" name="name" value={formData.name} onChange={handleChange} autoComplete="name" placeholder="Jane Doe" required maxLength={100} />
                                </div>
                                <div className="field">
                                    <label htmlFor="contact-company">Company <span>(optional)</span></label>
                                    <input id="contact-company" name="company" value={formData.company} onChange={handleChange} autoComplete="organization" placeholder="Acme Inc." maxLength={100} />
                                </div>
                            </div>
                            <div className="field">
                                <label htmlFor="contact-email">Email address</label>
                                <input id="contact-email" type="email" name="email" value={formData.email} onChange={handleChange} autoComplete="email" placeholder="you@company.com" required maxLength={254} />
                            </div>
                            <div className="field">
                                <label htmlFor="contact-message">Message</label>
                                <textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} placeholder="Tell me about the role or project…" required minLength={10} maxLength={2000} />
                            </div>
                            <button className="button button-primary" type="submit">
                                Send via WhatsApp <Send size={15} aria-hidden="true" />
                            </button>
                        </form>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

export default Contact;
