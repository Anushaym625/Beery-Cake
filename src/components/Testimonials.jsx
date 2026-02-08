import React from 'react';

const testimonialsData = [
    {
        id: 1,
        name: "Aditi Sharma",
        location: "Bangalore",
        text: "The best cheesecake I've ever had! It's so light and not too sweet. Perfect for my cheat days without the guilt.",
        rating: 5
    },
    {
        id: 2,
        name: "Rahul Verma",
        location: "Delhi",
        text: "Ordered a custom cake for my wife's birthday. The presentation was stunning and the taste was divine. Highly recommended!",
        rating: 5
    },
    {
        id: 3,
        name: "Sneha Patel",
        location: "Bangalore",
        text: "I love that they use natural ingredients. Finally, a bakery that cares about health as much as taste.",
        rating: 4
    }
];

const Testimonials = () => {
    return (
        <section className="testimonials" style={{ padding: '8rem 0', background: '#fff', position: 'relative', zIndex: 100 }}>
            <div className="container">
                <h2 className="section-title">What Our Customers Say</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                    marginTop: '3rem'
                }}>
                    {testimonialsData.map((item) => (
                        <div key={item.id} style={{
                            background: '#FFF0F5',
                            padding: '2rem',
                            borderRadius: '20px',
                            boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                            textAlign: 'center',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center'
                        }}>
                            <div style={{ color: '#FFD700', fontSize: '1.2rem', marginBottom: '1rem' }}>
                                {"★".repeat(item.rating)}
                            </div>
                            <p style={{ fontStyle: 'italic', color: '#555', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                                "{item.text}"
                            </p>
                            <h4 style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>{item.name}</h4>
                            <span style={{ fontSize: '0.8rem', color: '#999' }}>{item.location}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
