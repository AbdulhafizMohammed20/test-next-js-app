// pages/unauthorized.js

import Head from 'next/head';
import Link from 'next/link';
import styles from '../styles/unauthorized.module.css'; // Import the CSS module

export default function Unauthorized() {
  return (
    <>
      <Head>
        <title>Unauthorized - Performance Evaluation System</title>
      </Head>

      <div className={styles.unauthorizedContainer}>
        <div className={styles.unauthorizedContent}>
          <h1>Access Denied</h1>
          <p>You don't have permission to access this page.</p>
          <div className={styles.actionButtons}>
            <Link href="/dashboard" passHref>
              <button className={styles.btnPrimary}>Go to Dashboard</button>
            </Link>
            <Link href="/" passHref>
              <button className={styles.btnSecondary}>Go to Home</button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}