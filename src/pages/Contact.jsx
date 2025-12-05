import React from 'react';
import Button from '../components/Button';
import { Mail, Phone, MapPin } from 'lucide-react';
import '../styles/pages/Contact.css';
import usePageTitle from '../hooks/usePageTitle';

const Contact = () => {
    usePageTitle('Contact Us');
    return (
        <div className="container section contact-page">
            <div className="contact-header">
                <h1>Get in Touch</h1>
                <p>We'd love to hear from you and your furry friends.</p>
            </div>

            <div className="contact-grid">
                <div className="contact-info">
                    <div className="info-card">
                        <Mail size={24} />
                        <h3>Email</h3>
                        <p>hello@purrfecttreats.com</p>
                        <p>support@purrfecttreats.com</p>
                    </div>
                    <div className="info-card">
                        <Phone size={24} />
                        <h3>Phone</h3>
                        <p>(555) 123-4567</p>
                        <p>Mon-Fri, 9am - 5pm EST</p>
                    </div>
                    <div className="info-card">
                        <MapPin size={24} />
                        <h3>Visit Us</h3>
                        <p>123 Cat Nip Lane</p>
                        <p>Meow City, CA 90210</p>
                    </div>
                </div>

                <div className="contact-form-wrapper">
                    <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert("Message sent!"); }}>
                        <div className="form-group">
                            <label>Name</label>
                            <input type="text" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input type="email" placeholder="Your Email" required />
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea rows="5" placeholder="How can we help?" required></textarea>
                        </div>
                        <Button type="submit" variant="primary" className="btn-full">Send Message</Button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
