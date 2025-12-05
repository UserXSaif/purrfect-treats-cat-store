import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import '../styles/pages/Checkout.css';
import usePageTitle from '../hooks/usePageTitle';

const Checkout = () => {
    usePageTitle('Checkout');
    const { cartTotal, clearCart } = useCart();
    const [step, setStep] = useState(1);

    if (step === 2) {
        return (
            <div className="container section checkout-success">
                <div className="success-icon">🎉</div>
                <h1>Order Placed!</h1>
                <p>Thank you for choosing Purrfect Treats. Your cat will love it.</p>
                <Button to="/" variant="secondary" onClick={clearCart}>Back Home</Button>
            </div>
        );
    }

    return (
        <div className="container section checkout-page">
            <h1>Checkout</h1>
            <div className="checkout-grid">
                <div className="checkout-form">
                    <h2>Shipping Details</h2>
                    <form onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" required placeholder="John Doe" />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input type="email" required placeholder="john@example.com" />
                        </div>
                        <div className="form-group">
                            <label>Address</label>
                            <input type="text" required placeholder="123 Cat St" />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>City</label>
                                <input type="text" required />
                            </div>
                            <div className="form-group">
                                <label>Zip Code</label>
                                <input type="text" required />
                            </div>
                        </div>

                        <h2>Payment</h2>
                        <div className="payment-placeholder">
                            <p>💳 Credit Card (Stripe Mode Test)</p>
                        </div>

                        <Button type="submit" variant="primary" className="btn-block">
                            Pay ${cartTotal.toFixed(2)}
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
