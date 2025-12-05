import React from 'react';
import '../styles/components/Testimonials.css';

const testimonials = [
    { id: 1, name: "Whiskers & Sarah", text: "My cat never purred this much before! The salmon delight is his absolute favorite. Truly purrfect!", role: "Cat Mom" },
    { id: 2, name: "Luna & Tom", text: "Finally, organic food that doesn't break the bank. Luna's coat is shinier than ever.", role: "Happy Customer" },
    { id: 3, name: "Milo & Jen", text: "The toys are durable and safe. Milo plays with the feather wand for hours!", role: "Cat Lover" }
];

const Testimonials = () => {
    return (
        <section className="section section-testimonials">
            <div className="container">
                <h2 className="section-title" style={{ textAlign: 'center' }}>Purrs from Customers</h2>
                <div className="testimonials-grid">
                    {testimonials.map((t) => (
                        <div key={t.id} className="testimonial-card">
                            <div className="quote-icon">❝</div>
                            <p className="testimonial-text">{t.text}</p>
                            <div className="testimonial-author">
                                <h4>{t.name}</h4>
                                <span>{t.role}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
