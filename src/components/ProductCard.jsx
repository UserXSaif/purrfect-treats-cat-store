import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import '../styles/components/ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="shop-product-card">
            <Link to={`/product/${product.id}`} className="shop-img-wrapper">
                <img src={product.image} alt={product.name} loading="lazy" />
                {product.price < 10 && <span className="badge-sale">Best Value</span>}
            </Link>

            <div className="shop-product-info">
                <div className="shop-rating">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            size={14}
                            fill={i < product.rating ? "var(--color-yellow)" : "none"}
                            color={i < product.rating ? "var(--color-yellow)" : "#ccc"}
                        />
                    ))}
                </div>

                <Link to={`/product/${product.id}`} className="shop-product-title">{product.name}</Link>
                <p className="shop-product-category">{product.category.replace('-', ' ')}</p>

                <div className="shop-product-bottom">
                    <span className="price">${product.price.toFixed(2)}</span>
                    <button
                        className="add-cart-btn"
                        onClick={() => addToCart(product)}
                        aria-label="Add to Cart"
                    >
                        <ShoppingCart size={18} /> Add
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
