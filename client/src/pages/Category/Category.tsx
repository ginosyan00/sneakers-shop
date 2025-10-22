import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { productAPI } from '../../services/api';
import ProductCard from '../../components/ProductCard/ProductCard';
import './Category.css';

interface Product {
  _id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  onSale?: boolean;
  images: string[];
  category: string;
  inStock: boolean;
  featured: boolean;
}

const Category: React.FC = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (categoryName) {
      fetchCategoryProducts();
    }
  }, [categoryName]);

  const fetchCategoryProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      let response;
      if (categoryName === 'sale') {
        // Fetch all products and filter for sale items
        response = await productAPI.getProducts({ limit: 50 });
        const saleProducts = response.data.data.filter((product: Product) => product.onSale === true);
        setProducts(saleProducts);
      } else {
        // Fetch products by category
        response = await productAPI.getProducts({ 
          limit: 50,
          category: categoryName 
        });
        setProducts(response.data.data);
      }
    } catch (err) {
      setError('Failed to load products');
      console.error('Error fetching category products:', err);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryTitle = () => {
    if (categoryName === 'sale') return 'Sale';
    if (categoryName === 'men') return 'Men';
    if (categoryName === 'women') return 'Women';
    if (categoryName === 'kids') return 'Kids';
    return (categoryName?.charAt(0).toUpperCase() || '') + (categoryName?.slice(1) || '') || 'Category';
  };

  const getCategoryDescription = () => {
    if (categoryName === 'sale') return 'Discover amazing deals and discounts on our premium footwear collection';
    if (categoryName === 'men') return 'Explore our complete collection of men\'s athletic and lifestyle footwear';
    if (categoryName === 'women') return 'Discover stylish and comfortable women\'s shoes for every occasion';
    if (categoryName === 'kids') return 'Find the perfect shoes for your little ones with our kids\' collection';
    return `Explore our ${categoryName} collection`;
  };

  if (loading) {
    return (
      <div className="category-page">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading {getCategoryTitle().toLowerCase()} products...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="category-page">
        <div className="container">
          <div className="error-container">
            <h2>Oops! Something went wrong</h2>
            <p>{error}</p>
            <button onClick={fetchCategoryProducts} className="btn btn-primary">
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="category-page">
      <div className="container">
        {/* Category Header */}
        <div className="category-header">
          <h1 className="category-title">{getCategoryTitle()} Products</h1>
          <p className="category-description">{getCategoryDescription()}</p>
          <div className="category-stats">
            <span className="product-count">{products.length} products found</span>
          </div>
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">👟</div>
            <h3>No products found</h3>
            <p>We're working on adding more amazing {getCategoryTitle().toLowerCase()} products. Check back soon!</p>
            <a href="/" className="btn btn-primary">Back to Home</a>
          </div>
        )}
      </div>
    </div>
  );
};

export default Category;
