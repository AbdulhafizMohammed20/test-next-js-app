// src/components/Header.js
import Link from 'next/link';
import styles from '../../../styles/Home.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <Link href="/" className={styles.logo}>
          Performance Evaluation System
        </Link>
        <nav className={styles.nav}>
          <Link href="/">Home</Link>
          <Link href="#features">Features</Link>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
        </nav>
      </div>
    </header>
  );
}