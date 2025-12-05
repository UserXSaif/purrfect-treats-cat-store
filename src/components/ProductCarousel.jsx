import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, ArrowRight, ArrowLeft } from 'lucide-react';
import Button from './Button';
import { useCart } from '../context/CartContext';
import '../styles/components/ProductCarousel.css';

const popularProducts = [
    { id: 1, name: 'Salmon Delight', price: 12.99, rating: 5, image: 'https://images.unsplash.com/photo-1597843786271-105124152c92?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Fresh salmon mix.' },
    { id: 2, name: 'Chicken Paté', price: 9.99, rating: 4, image: 'https://images.unsplash.com/photo-1548191265-cc70d3d4bca3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Smooth chicken paté.' },
    { id: 3, name: 'Feather Wand', price: 15.50, rating: 5, image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Interactive fun.' },
    { id: 4, name: 'Organic Kibble', price: 24.99, rating: 5, image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Daily nutrition.' },
    { id: 5, name: 'Tuna Treats', price: 6.99, rating: 4, image: 'https://images.unsplash.com/photo-1596272875829-ca7360936af5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Tasty bites.' },
];

const ProductCarousel = () => {
    const scrollRef = useRef(null);
    const { addToCart } = useCart();

    const scroll = (direction) => {
        const { current } = scrollRef;
        if (current) {
            const scrollAmount = direction === 'left' ? -300 : 300;
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <section className="section section-carousel">
            <div className="container">
                <div className="carousel-header">
                    <h2 className="section-title">Popular Picks</h2>
                    <div className="carousel-nav">
                        <button onClick={() => scroll('left')} aria-label="Scroll Left"><ArrowLeft size={20} /></button>
                        <button onClick={() => scroll('right')} aria-label="Scroll Right"><ArrowRight size={20} /></button>
                    </div>
                </div>

                <div className="carousel-track" ref={scrollRef}>
                    {popularProducts.map((product) => (
                        <div key={product.id} className="product-card">
                            <div className="product-img-wrapper">
                                <img src={product.image} alt={product.name} />
                                <button
                                    className="quick-add-btn"
                                    onClick={() => addToCart(product)}
                                    aria-label="Add to Cart"
                                >
                                    <ShoppingCart size={18} />
                                </button>
                            </div>
                            <div className="product-info">
                                <div className="rating">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={12}
                                            fill={i < product.rating ? "var(--color-yellow)" : "none"}
                                            color={i < product.rating ? "var(--color-yellow)" : "#ccc"}
                                        />
                                    ))}
                                </div>
                                <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
                                <p className="product-price">${product.price.toFixed(2)}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <Button to="/shop" variant="secondary">View All Products</Button>
                </div>
            </div>
        </section>
    );
};

export default ProductCarousel;
