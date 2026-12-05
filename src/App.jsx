import { useState } from 'react';
import products from './data.json';
import './App.css';

const categories = [
  'All',
  'Baby Products',
  'Bags',
  'Books',
  'Cars',
  'Clothes',
  'Digital Tools',
  'Drinks',
  'Fast Food',
  'Furniture',
  'Groceries',
  'Meat',
  'Online Lessons',
  'Phones',
  'Ramen',
  'Shoes',
  'Skincare Products',
  'Snacks',
  'Stationery',
  'Sweets',
  'Toys',
];

function App() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const query = search.trim().toLowerCase();

  const filteredProducts = products.filter((product) =>
    (selectedCategory === 'All'
      || (categories.includes(product.category) ? product.category : 'Toys') === selectedCategory)
    && `${product.name} ${product.category} ${product.description || ''}`
      .toLowerCase().includes(query),
  );

  return (
    <main className="store">
      <header className="store__header">
        <div>
          <p className="store__eyebrow">SHOP</p>
          <h1>Product Catalog</h1>
          <p className="store__count">
            {query
              ? `${filteredProducts.length} products found`
              : `${products.length} products`}
          </p>
        </div>

        <label className="search">
          <span className="search__icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
          />
        </label>
      </header>

      <nav className="category-nav" aria-label="Product categories">
        {categories.map((category) => (
          <button
            className={`category-nav__button${selectedCategory === category ? ' is-active' : ''}`}
            key={category}
            type="button"
            aria-pressed={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      {filteredProducts.length > 0 ? (
        <section className="catalog" aria-label="Products">
          {filteredProducts.map((product) => (
            <div
              className="product-card"
              key={`${product.category}-${product.id}`}
            >
              <img
                className="product-card__image"
                src={product.img}
                alt={product.name}
              />
              <div className="product-card__details">
                <p className="product-card__category">{product.category}</p>
                <h2>{product.name}</h2>
                {product.description && (
                  <p className="product-card__description">
                    {product.description}
                  </p>
                )}
                {Number.isFinite(Number(product.price)) && product.price !== null && (
                  <p className="product-card__price">
                    ${Number(product.price).toFixed(2)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </section>
      ) : (
        <p className="empty-state" role="status">
          No products found for "{search}".
        </p>
      )}
    </main>
  );
}

export default App;
