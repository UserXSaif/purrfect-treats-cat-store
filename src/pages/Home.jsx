import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import ProductCarousel from '../components/ProductCarousel';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';
import usePageTitle from '../hooks/usePageTitle';

const Home = () => {
    usePageTitle('Home');
    return (
        <div className="home-page">
            <Hero />
            <Features />
            <ProductCarousel />
            <Testimonials />
            <Newsletter />
        </div>
    );
};

export default Home;
