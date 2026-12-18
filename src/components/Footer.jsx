import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <span className={styles.logo}>🛍️ ShopView</span>
          <p>Sua loja online de confiança.<br />Qualidade e praticidade em um só lugar.</p>
        </div>
        <div className={styles.links}>
          <h4>Links</h4>
          <a href="#">Sobre nós</a>
          <a href="#">Política de privacidade</a>
          <a href="#">Termos de uso</a>
          <a href="#">FAQ</a>
        </div>
        <div className={styles.links}>
          <h4>Categorias</h4>
          <a href="#">Eletrônicos</a>
          <a href="#">Roupas</a>
          <a href="#">Casa</a>
          <a href="#">Esportes</a>
        </div>
        <div className={styles.links}>
          <h4>Contato</h4>
          <a href="#">contato@shopview.com.br</a>
          <a href="#">(11) 99999-9999</a>
          <a href="#">Instagram</a>
          <a href="#">WhatsApp</a>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} ShopView. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
