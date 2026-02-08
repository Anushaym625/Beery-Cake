import React from 'react';
import Ingredients from '../components/Ingredients';

const About = () => {
    return (
        <div style={{ paddingTop: '8rem', minHeight: '80vh' }}>
            <div className="container" style={{ marginBottom: '4rem', textAlign: 'center' }}>
                <h1 className="section-title">About Berry Cake</h1>
                <p style={{ maxWidth: '700px', margin: '0 auto', lineHeight: '1.8', color: '#555' }}>
                    At Berry Cake, we believe that you shouldn't have to compromise on taste to eat fast.
                    Our journey began with a simple mission: to create desserts that are as nutritious as they are delicious.
                    We use only the finest natural ingredients, avoiding sugar and artificial preservatives.
                </p>
            </div>
            <Ingredients />
        </div>
    );
};

export default About;
