// src/pages/index.js
import Head from 'next/head';
import Header from '../components/common/Header/Header';
import Footer from '../components/common/Footer/Footer';
import styles from  '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Performance Evaluation System</title>
        <meta name="description" content="Streamline quarterly employee evaluations" />
        <link rel="icon" href="/favicon.ico" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Head>

      <Header />

      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Streamline Employee Performance Evaluations</h1>
            <p className={styles.heroDescription}>
              Our Performance Evaluation System helps organizations assess employee performance across multiple dimensions with transparent, fair, and comprehensive 360° evaluations.
            </p>
            <div className={styles.heroButtons}>
              <a href="/login" className={styles.primaryButton}>Get Started</a>
              <a href="#features" className={styles.secondaryButton}>Learn More</a>
            </div>
          </div>
          <div className={styles.heroImage}>
            <div className={styles.placeholderImage}></div>
          </div>
        </section>

        <section id="features" className={styles.features}>
          <h2 className={styles.sectionTitle}>Key Features</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>📊</div>
              <h3>Quarterly Evaluations</h3>
              <p>Track and measure employee performance every quarter with consistent metrics.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🎯</div>
              <h3>Percentage-Based Scoring</h3>
              <p>Assign and calculate performance scores using precise percentage metrics.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>👥</div>
              <h3>Multi-Source Feedback</h3>
              <p>Collect 360° evaluations from self, peers, and managers for comprehensive assessment.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🔧</div>
              <h3>Role-Based Evaluation</h3>
              <p>Customize evaluation criteria based on specific job roles and responsibilities.</p>
            </div>
          </div>
        </section>

        <section className={styles.howItWorks}>
          <h2 className={styles.sectionTitle}>How It Works</h2>
          <div className={styles.steps}>
            <div className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <h3>Set Up Evaluation</h3>
              <p>Administrators configure evaluation periods and criteria.</p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <h3>Collect Feedback</h3>
              <p>Employees, peers, and managers provide assessments through the platform.</p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <h3>Calculate Results</h3>
              <p>The system automatically calculates scores based on weighted percentages.</p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>4</div>
              <h3>Review Insights</h3>
              <p>Gain valuable insights into employee performance and areas for development.</p>
            </div>
          </div>
        </section>

        <section className={styles.cta}>
          <h2>Ready to Transform Your Performance Management?</h2>
          <p>Join organizations that have improved transparency and fairness in employee evaluations.</p>
          <div className={styles.ctaButtons}>
            <a href="/register" className={styles.primaryButton}>Create Account</a>
            <a href="/login" className={styles.secondaryButton}>Sign In</a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}