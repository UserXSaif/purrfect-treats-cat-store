import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Filter, X } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import '../styles/pages/Shop.css';

const Shop = () => {
    usePageTitle('Shop');
    const [searchParams, setSearchParams] = useSearchParams();
    const initialCategory = searchParams.get('category') || 'all';

    const [selectedCategory, setSelectedCategory] = useState(initialCategory);
    const [priceRange, setPriceRange] = useState(50);
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const categories = ['all', 'dry-food', 'wet-food', 'snacks', 'toys'];

    // Handle URL param sync
    const handleCategoryChange = (cat) => {
        setSelectedCategory(cat);
        if (cat === 'all') {
            searchParams.delete('category');
        } else {
            searchParams.set('category', cat);
        }
        setSearchParams(searchParams);
        setIsFilterOpen(false); // Close mobile drawer on selection
    };

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchCategory = selectedCategory === 'all' || product.category === selectedCategory;
            const matchPrice = product.price <= priceRange;
            return matchCategory && matchPrice;
        });
    }, [selectedCategory, priceRange]);

    return (
        <div className="container section shop-page">
            {/* Mobile Filter Toggle */}
            <button
                className="mobile-filter-toggle"
                onClick={() => setIsFilterOpen(true)}
            >
                <Filter size={20} /> Filters
            </button>

            {/* Sidebar Filters */}
            <aside className={`shop-sidebar ${isFilterOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <h3>Filters</h3>
                    <button className="close-filter" onClick={() => setIsFilterOpen(false)}>
                        <X size={24} />
                    </button>
                </div>

                <div className="filter-group">
                    <h4>Category</h4>
                    <ul>
                        {categories.map(cat => (
                            <li key={cat}>
                                <button
                                    className={selectedCategory === cat ? 'active' : ''}
                                    onClick={() => handleCategoryChange(cat)}
                                >
                                    {cat.replace('-', ' ')}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="filter-group">
                    <h4>Max Price: ${priceRange}</h4>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={priceRange}
                        onChange={(e) => setPriceRange(Number(e.target.value))}
                        className="price-slider"
                    />
                </div>
            </aside>

            {/* Product Grid */}
            <main className="shop-main">
                <div className="shop-header">
                    <h1>Shop All Products</h1>
                    <p>{filteredProducts.length} items found</p>
                </div>

                {filteredProducts.length > 0 ? (
                    <div className="shop-grid">
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="no-results">
                        <p>No products found matching your filters.</p>
                        <button onClick={() => { setSelectedCategory('all'); setPriceRange(100); }} className="btn-link">
                            Clear Filters
                        </button>
                    </div>
                )}
            </main>

            {/* Overlay for mobile drawer */}
            {isFilterOpen && <div className="sidebar-overlay" onClick={() => setIsFilterOpen(false)}></div>}
        </div>
    );
};

export default Shop;
