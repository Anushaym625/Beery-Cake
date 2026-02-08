import React from 'react';

const Contact = () => {
    return (
        <div style={{ paddingTop: '10rem', minHeight: '80vh', background: '#FFFFFF' }}>
            <div className="container" style={{ maxWidth: '800px', background: 'white', padding: '3rem', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                <h1 className="section-title">Contact Us</h1>
                <p style={{ textAlign: 'center', marginBottom: '2rem', color: '#666' }}>
                    Have a question or want to order a custom cake? Reach out to us!
                </p>

                <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '1fr 1fr' }}>
                    <div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--color-primary)' }}>Contact Info</h3>
                        <p style={{ marginBottom: '0.5rem' }}><strong>Phone:</strong> +91 98765 43210</p>
                        <p style={{ marginBottom: '0.5rem' }}><strong>Email:</strong> hello@berrycake.in</p>
                        <p style={{ marginBottom: '0.5rem' }}><strong>Address:</strong> Shop 12, Indiranagar 100ft Road, Bangalore</p>
                    </div>

                    <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <input type="text" placeholder="Your Name" style={{ padding: '1rem', borderRadius: '8px', border: '1px solid #eee', background: '#f9f9f9' }} />
                        <input type="email" placeholder="Your Email" style={{ padding: '1rem', borderRadius: '8px', border: '1px solid #eee', background: '#f9f9f9' }} />
                        <textarea rows="4" placeholder="Your Message" style={{ padding: '1rem', borderRadius: '8px', border: '1px solid #eee', background: '#f9f9f9' }}></textarea>
                        <button className="btn btn-primary" type="button">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
