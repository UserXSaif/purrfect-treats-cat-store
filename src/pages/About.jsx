import React from 'react';
import '../styles/pages/About.css';
import { Heart, Star, Users } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';

const About = () => {
    usePageTitle('About Us');
    return (
        <div className="container section about-page">
            <div className="about-hero">
                <h1>Our Story</h1>
                <p>From a small kitchen to thousands of happy paws.</p>
            </div>

            <div className="about-content">
                <div className="about-text">
                    <h2>Mission: Purrfect Nourishment</h2>
                    <p>
                        Started in 2020, Purrfect Treats was born out of a simple frustration: looking at the ingredients list of "premium" cat food and seeing fillers.
                        We believe our feline friends deserve real food, not mystery meat.
                    </p>
                    <p>
                        We partner with local farmers to source organic meats and sustainable fish, ensuring every bite is packed with nutrition and flavor.
                    </p>
                </div>
                <div className="about-image">
                    <img src="https://images.unsplash.com/photo-1511044568932-338cba0fb803?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Cat eating" />
                </div>
            </div>

            <div className="stats-section">
                <div className="stat-card">
                    <Heart size={40} />
                    <h3>10k+</h3>
                    <p>Happy Cats</p>
                </div>
                <div className="stat-card">
                    <Star size={40} />
                    <h3>5-Star</h3>
                    <p>Quality Rating</p>
                </div>
                <div className="stat-card">
                    <Users size={40} />
                    <h3>24/7</h3>
                    <p>Vet Support</p>
                </div>
            </div>

            <div className="founder-section">
                <div className="founder-img">
                    <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Founder" />
                </div>
                <div className="founder-text">
                    <h2>Meet Sarah</h2>
                    <p className="founder-role">Founder & Chief Cat Cuddler</p>
                    <p>
                        "I started this company for my own cat, Whiskers. Now, I'm proud to share our healthy recipes with cat lovers everywhere."
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;
