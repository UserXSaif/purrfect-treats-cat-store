import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import '../styles/pages/Cart.css';
import usePageTitle from '../hooks/usePageTitle';

const Cart = () => {
    usePageTitle('Cart');
    const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div className="container section cart-empty">
                <h2>Your Cart is Empty</h2>
                <p>Looks like you haven't added any treats yet.</p>
                <Button to="/shop" variant="primary">Start Shopping</Button>
            </div>
        );
    }

    return (
        <div className="container section cart-page">
            <h1>Shopping Cart</h1>

            <div className="cart-layout">
                <div className="cart-items">
                    {cartItems.map(item => (
                        <div key={item.id} className="cart-item">
                            <div className="cart-img-wrapper">
                                <img src={item.image} alt={item.name} />
                            </div>

                            <div className="cart-item-info">
                                <Link to={`/product/${item.id}`} className="cart-item-title">{item.name}</Link>
                                <p className="cart-item-price">${item.price.toFixed(2)}</p>
                            </div>

                            <div className="cart-actions">
                                <div className="qty-selector-sm">
                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}><Minus size={14} /></button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={14} /></button>
                                </div>
                                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="cart-summary">
                    <h3>Order Summary</h3>
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="summary-row">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <div className="summary-divider"></div>
                    <div className="summary-row total">
                        <span>Total</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>

                    <Button to="/checkout" variant="primary" className="checkout-btn-full">
                        Proceed to Checkout <ArrowRight size={18} />
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
