import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import { useProducts } from './hooks/useProducts';
import styles from './App.module.css';

export default function App() {
  const { products: allProducts, categories, loading, error } = useProducts();

  const [cart,           setCart]           = useState([]);
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [search,         setSearch]         = useState('');
  const [sortBy,         setSortBy]         = useState('default');

  function handleAddToCart(product) {
    setCart((prev) => [...prev, product]);
  }

  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    if (activeCategory !== 'Todos') {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.description || '').toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case 'price-asc':  result.sort((a, b) => a.price - b.price);     break;
      case 'price-desc': result.sort((a, b) => b.price - a.price);     break;
      case 'rating':     result.sort((a, b) => b.rating - a.rating);   break;
      case 'reviews':    result.sort((a, b) => b.reviews - a.reviews); break;
      default: break;
    }

    return result;
  }, [allProducts, activeCategory, search, sortBy]);

  return (
    <div className={styles.app}>
      <Header cartCount={cart.length} />
      <main>
        <Hero />

        <Filters
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          categories={categories}
          search={search}
          onSearchChange={setSearch}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {error && (
          <div className={styles.errorBanner}>
            ⚠️ Usando dados locais — Supabase não conectado: <code>{error}</code>
          </div>
        )}

        {loading ? (
          <div className={styles.loadingWrapper}>
            <div className={styles.spinner} />
            <p>Carregando produtos…</p>
          </div>
        ) : (
          <>
            <div className={styles.resultsInfo}>
              <span>
                {filteredProducts.length} produto{filteredProducts.length !== 1 ? 's' : ''}{' '}
                encontrado{filteredProducts.length !== 1 ? 's' : ''}
              </span>
            </div>
            <ProductGrid products={filteredProducts} onAddToCart={handleAddToCart} />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
