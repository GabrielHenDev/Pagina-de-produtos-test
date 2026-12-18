import React, { useState } from 'react';
import styles from './ProductCard.module.css';

function StarRating({ rating }) {
  return (
    <div className={styles.stars}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={star <= Math.round(rating) ? styles.starFilled : styles.starEmpty}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function ProductCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  function handleAddToCart() {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          src={product.image}
          alt={product.name}
          className={styles.image}
          loading="lazy"
        />
        {product.badge && (
          <span className={`${styles.badge} ${styles['badge' + product.badge.replace(/\s/g, '')]}`}>
            {product.badge}
          </span>
        )}
        {discount && (
          <span className={styles.discount}>-{discount}%</span>
        )}
        <button
          className={`${styles.likeBtn} ${liked ? styles.liked : ''}`}
          onClick={() => setLiked(!liked)}
          aria-label="Favoritar"
        >
          {liked ? '❤️' : '🤍'}
        </button>
      </div>

      <div className={styles.body}>
        <span className={styles.category}>{product.category}</span>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.description}>{product.description}</p>

        <div className={styles.ratingRow}>
          <StarRating rating={product.rating} />
          <span className={styles.rating}>{product.rating}</span>
          <span className={styles.reviews}>({product.reviews})</span>
        </div>

        <div className={styles.priceRow}>
          <div className={styles.prices}>
            {product.oldPrice && (
              <span className={styles.oldPrice}>
                R$ {product.oldPrice.toFixed(2).replace('.', ',')}
              </span>
            )}
            <span className={styles.price}>
              R$ {product.price.toFixed(2).replace('.', ',')}
            </span>
          </div>
          <button
            className={`${styles.addBtn} ${added ? styles.addedBtn : ''}`}
            onClick={handleAddToCart}
          >
            {added ? '✓ Adicionado' : '+ Carrinho'}
          </button>
        </div>
      </div>
    </div>
  );
}
