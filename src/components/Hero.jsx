import React from 'react';
import Button from './Button';
import '../styles/components/Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <h1 className="hero-title">Healthy Meals. <br />Happy Paws.</h1>
                    <p className="hero-subtitle">
                        Premium nourishment and fun for your furry friend.
                        Made with love, approved by vets.
                    </p>
                    <div className="hero-actions">
                        <Button to="/shop" variant="primary" className="hero-btn">Shop Now</Button>
                        <Button to="/about" variant="secondary" className="hero-btn">Our Story</Button>
                    </div>
                </div>
                <div className="hero-image-wrapper">
                    <img
                        src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Happy Cat in Box"
                        className="hero-image"
                    />
                    {/* Floating Elements (Decorative) */}
                    <div className="float-card card-1">
                        <span>😻</span> <p>100% Organic</p>
                    </div>
                    <div className="float-card card-2">
                        <span>🐟</span> <p>Fresh Fish</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
