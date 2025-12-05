import React from 'react';
import Button from './Button';
import '../styles/components/Newsletter.css';

const Newsletter = () => {
    return (
        <section className="section section-newsletter">
            <div className="container newsletter-container">
                <div className="newsletter-content">
                    <h2>Join Our Purr Club</h2>
                    <p>Get exclusive deals, cat care tips, and cute updates delivered to your inbox.</p>
                </div>
                <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                    <input type="email" placeholder="Enter your email" required />
                    <Button type="submit" variant="secondary">Subscribe</Button>
                </form>
            </div>
        </section>
    );
};

export default Newsletter;
