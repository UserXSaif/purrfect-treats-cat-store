import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import '../styles/components/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">

                {/* Brand */}
                <div className="footer-brand">
                    <h2 className="footer-logo">Purrfect Treats</h2>
                    <p className="footer-tagline">Healthy Meals. Happy Paws.</p>
                    <div className="social-links">
                        <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                        <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                        <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                    </div>
                </div>

                {/* Links */}
                <div className="footer-links">
                    <h3>Shop</h3>
                    <ul>
                        <li><Link to="/shop?category=dry-food">Dry Food</Link></li>
                        <li><Link to="/shop?category=wet-food">Wet Food</Link></li>
                        <li><Link to="/shop?category=snacks">Snacks</Link></li>
                        <li><Link to="/shop?category=toys">Toys</Link></li>
                    </ul>
                </div>

                <div className="footer-links">
                    <h3>Company</h3>
                    <ul>
                        <li><Link to="/about">Our Story</Link></li>
                        <li><Link to="/contact">Contact Us</Link></li>
                        <li><Link to="/faq">FAQ</Link></li>
                        <li><a href="#">Privacy Policy</a></li>
                    </ul>
                </div>

                {/* Contact */}
                <div className="footer-contact">
                    <h3>Contact Us</h3>
                    <ul>
                        <li>
                            <Mail size={16} /> <span>hello@purrfecttreats.com</span>
                        </li>
                        <li>
                            <Phone size={16} /> <span>(555) 123-4567</span>
                        </li>
                        <li>
                            <MapPin size={16} /> <span>123 Cat Nip Lane, Meow City</span>
                        </li>
                    </ul>
                </div>

            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Purrfect Treats. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
