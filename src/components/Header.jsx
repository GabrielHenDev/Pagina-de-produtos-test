import React from 'react';
import styles from './Header.module.css';

export default function Header({ cartCount }) {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>🛍️</span>
          <span className={styles.logoText}>ShopView</span>
        </div>
        <nav className={styles.nav}>
          <a href="#" className={styles.navLink}>Início</a>
          <a href="#" className={styles.navLink}>Categorias</a>
          <a href="#" className={styles.navLink}>Promoções</a>
          <a href="#" className={styles.navLink}>Contato</a>
        </nav>
        <div className={styles.actions}>
          <button className={styles.cartBtn}>
            <span className={styles.cartIcon}>🛒</span>
            {cartCount > 0 && (
              <span className={styles.cartBadge}>{cartCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
