import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import ProductShowcase from '../components/ProductShowcase';
import Ingredients from '../components/Ingredients';
import Testimonials from '../components/Testimonials';

const Home = () => {
    return (
        <>
            <Hero />
            {/* Features moved to Hero */}
            <ProductShowcase />
            <Ingredients />
            <Testimonials />
        </>
    );
};

export default Home;
