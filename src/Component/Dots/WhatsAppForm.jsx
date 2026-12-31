import { profile } from '../../data/profile';

const openWhatsApp = (event) => {
    event.preventDefault();
    const { name, email, company, message } = Object.fromEntries(new FormData(event.currentTarget));
    const text = [
        `Name: ${name}`,
        `Email: ${email}`,
        company && `Company: ${company}`,
        `Message: ${message}`,
    ].filter(Boolean).join('\n');
    // The fields stay filled in, so nothing is lost if WhatsApp does not open.
    window.open(`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
};

const WhatsAppForm = () => (
    <form className="contact-form" onSubmit={openWhatsApp}>
        <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Company (optional)<input name="company" autoComplete="organization" maxLength={100} /></label>
        <label className="wide">Email<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
        <label className="wide">Message<textarea name="message" rows={3} required minLength={10} maxLength={2000} /></label>
        <button className="btn" type="submit">Send on WhatsApp</button>
    </form>
);

export default WhatsAppForm;
