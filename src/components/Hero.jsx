import React from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <span className={styles.tag}>🔥 Ofertas da semana</span>
        <h1 className={styles.title}>
          Descubra os melhores<br />
          <span className={styles.highlight}>produtos para você</span>
        </h1>
        <p className={styles.subtitle}>
          Qualidade, variedade e preços incríveis em um só lugar. Explore nossa coleção e encontre o que você precisa.
        </p>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <strong>+2.000</strong>
            <span>Produtos</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <strong>4.9⭐</strong>
            <span>Avaliação</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <strong>Frete</strong>
            <span>Grátis acima R$299</span>
          </div>
        </div>
      </div>
      <div className={styles.illustration}>
        <div className={styles.circle1} />
        <div className={styles.circle2} />
        <span className={styles.emoji}>🛒</span>
      </div>
    </section>
  );
}
