// src/components/Footer.js
import styles from '../../../styles/Home.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerSection}>
          <h3>Performance Evaluation System</h3>
          <p>Streamlining quarterly employee evaluations with transparent, fair, and comprehensive assessments.</p>
        </div>
        <div className={styles.footerSection}>
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="#features">Features</a>
          <a href="/login">Login</a>
          <a href="/register">Register</a>
        </div>
        <div className={styles.footerSection}>
          <h4>Contact</h4>
          <p>Email: support@performance-eval.com</p>
          <p>Phone: +1 (555) 123-4567</p>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>&copy; {new Date().getFullYear()} Performance Evaluation System. All rights reserved.</p>
      </div>
    </footer>
  );
}