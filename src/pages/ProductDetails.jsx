import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Star, Minus, Plus, ShoppingCart, ArrowLeft, Check } from 'lucide-react';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import usePageTitle from '../hooks/usePageTitle';
import '../styles/pages/ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [qty, setQty] = useState(1);
    const [activeTab, setActiveTab] = useState('description');

    const product = products.find(p => p.id === parseInt(id));

    usePageTitle(product ? product.name : 'Product Not Found');

    // Determine related products
    const relatedProducts = products
        .filter(p => p.category === product?.category && p.id !== product?.id)
        .slice(0, 3);

    useEffect(() => {
        window.scrollTo(0, 0);
        setQty(1);
    }, [id]);

    if (!product) {
        return (
            <div className="container section text-center">
                <h2>Product not found</h2>
                <Button to="/shop" variant="secondary">Back to Shop</Button>
            </div>
        );
    }

    const handleAddToCart = () => {
        addToCart(product, qty);
    };

    return (
        <div className="container section product-page">
            <button onClick={() => navigate(-1)} className="back-link">
                <ArrowLeft size={16} /> Back
            </button>

            <div className="product-layout">
                <div className="product-gallery">
                    <img src={product.image} alt={product.name} className="main-image" />
                </div>

                <div className="product-details">
                    <div className="product-header">
                        <h1 className="product-title">{product.name}</h1>
                        <div className="product-meta">
                            <span className="rating-stars">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        fill={i < product.rating ? "var(--color-yellow)" : "none"}
                                        color={i < product.rating ? "var(--color-yellow)" : "#ccc"}
                                    />
                                ))}
                                <span className="rating-count">(124 reviews)</span>
                            </span>
                            <span className="stock-status"><Check size={14} /> In Stock</span>
                        </div>
                        <p className="product-price-lg">${product.price.toFixed(2)}</p>
                    </div>

                    <p className="product-short-desc">{product.description}</p>

                    <div className="product-actions">
                        <div className="qty-selector">
                            <button onClick={() => setQty(Math.max(1, qty - 1))} disabled={qty <= 1}><Minus size={16} /></button>
                            <span>{qty}</span>
                            <button onClick={() => setQty(qty + 1)}><Plus size={16} /></button>
                        </div>
                        <Button onClick={handleAddToCart} variant="primary" className="add-cart-lg">
                            <ShoppingCart size={20} /> Add to Cart
                        </Button>
                    </div>

                    <div className="product-tabs">
                        <div className="tab-headers">
                            <button
                                className={activeTab === 'description' ? 'active' : ''}
                                onClick={() => setActiveTab('description')}
                            >
                                Description
                            </button>
                            <button
                                className={activeTab === 'details' ? 'active' : ''}
                                onClick={() => setActiveTab('details')}
                            >
                                Details
                            </button>
                        </div>
                        <div className="tab-content">
                            {activeTab === 'description' && (
                                <p>{product.description} Perfect for your furry friend.</p>
                            )}
                            {activeTab === 'details' && (
                                <ul className="details-list">
                                    {product.ingredients && <li><strong>Ingredients:</strong> {product.ingredients}</li>}
                                    {product.weight && <li><strong>Weight:</strong> {product.weight}</li>}
                                    {product.material && <li><strong>Material:</strong> {product.material}</li>}
                                    <li><strong>Category:</strong> {product.category.replace('-', ' ')}</li>
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {relatedProducts.length > 0 && (
                <div className="related-products">
                    <h2 className="section-title">You May Also Like</h2>
                    <div className="shop-grid">
                        {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductDetails;
