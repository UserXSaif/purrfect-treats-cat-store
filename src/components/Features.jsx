import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/components/Features.css';
import { Award, Leaf, ShieldCheck, ArrowRight } from 'lucide-react';

const categories = [
    { id: 'dry', title: 'Premium Dry Food', img: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', link: '/shop?category=dry-food' },
    { id: 'wet', title: 'Wet Food', img: 'https://images.unsplash.com/photo-1596272875829-ca7360936af5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', link: '/shop?category=wet-food' },
    { id: 'snack', title: 'Healthy Snacks', img: 'https://images.unsplash.com/photo-1623366302587-b38b1ddaefd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', link: '/shop?category=snacks' },
    { id: 'toy', title: 'Cat Toys', img: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', link: '/shop?category=toys' },
];

const features = [
    { icon: <Award size={40} />, title: "Vet-Approved", desc: "Formulated by experts for optimal feline health." },
    { icon: <Leaf size={40} />, title: "Organic Ingredients", desc: "No artificial fillers, just 100% natural goodness." },
    { icon: <ShieldCheck size={40} />, title: "Durable & Safe", desc: "Toys tested for safety and built to last." },
];

const Features = () => {
    return (
        <>
            <section className="section section-categories">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Shop by Category</h2>
                        <p className="section-desc">Everything your cat needs for a happy life.</p>
                    </div>

                    <div className="categories-grid">
                        {categories.map((cat) => (
                            <Link to={cat.link} key={cat.id} className="category-card">
                                <div className="cat-img-wrapper">
                                    <img src={cat.img} alt={cat.title} />
                                    <div className="cat-overlay">
                                        <span className="cat-btn-text">Explore <ArrowRight size={16} /></span>
                                    </div>
                                </div>
                                <h3>{cat.title}</h3>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section-why">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Why Choose Us?</h2>
                    </div>
                    <div className="features-grid">
                        {features.map((feat, idx) => (
                            <div className="feature-card" key={idx}>
                                <div className="feature-icon">{feat.icon}</div>
                                <h3>{feat.title}</h3>
                                <p>{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Features;
