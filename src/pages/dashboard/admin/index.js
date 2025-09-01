// pages/dashboard/admin/index.js

import { useState, useEffect } from 'react';
import Head from 'next/head';
import ChatInterface from '../../components/ChatInterface';
import { useAuth } from '../../../contexts/AuthContext';
import { apiService } from '../../../services/api';
import ProtectedRoute from '../../../contexts/AuthContext';
import NotificationBell from  '../../../components/NotificationBell'
import styles from '../../../styles/admin-dashboard.module.css'; // Import the CSS module

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const data = await apiService.getAdminDashboard();
      setDashboardData(data);
    } catch (error) {
      setError('Failed to load dashboard data');
      console.error('Dashboard error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLaunchCycle = () => {
    // Will implement modal for launching new cycle
    console.log('Launch new evaluation cycle');
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner}></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="header-right">
   <NotificationBell />
  <button 
    className="chat-toggle"
    onClick={() => setShowChat(!showChat)}
    aria-label="Open chat"
  >
    💬
  </button>
    <ProtectedRoute requiredRole={['admin', 'super_admin']}>
      <>
        <Head>
          <title>Admin Dashboard - Performance Evaluation System</title>
        </Head>

        <div className={styles.adminDashboard}>
          <header className={styles.dashboardHeader}>
            <div className={styles.headerContent}>
              <h1>Admin Dashboard</h1>
              <div className={styles.userMenu}>
                <span>Welcome, {user?.name}</span>
                <button onClick={logout} className={styles.logoutBtn}>Logout</button>
              </div>
            </div>
          </header>

          <main className={styles.dashboardMain}>
            {error && (
              <div className={styles.errorBanner}>
                {error}
              </div>
            )}

            {/* System Overview */}
            <section className={styles.overviewSection}>
              <h2>System Overview</h2>
              <div className={styles.overviewCards}>
                <div className={styles.overviewCard}>
                  <h3>Total Employees</h3>
                  <p className={styles.stat}>{dashboardData?.totalEmployees || 0}</p>
                </div>
                <div className={styles.overviewCard}>
                  <h3>Active Cycles</h3>
                  <p className={styles.stat}>{dashboardData?.activeCycles || 0}</p>
                </div>
                <div className={styles.overviewCard}>
                  <h3>Completion Rate</h3>
                  <p className={styles.stat}>{dashboardData?.completionRate || 0}%</p>
                </div>
              </div>
            </section>

            {/* Quick Actions */}
            <section className={styles.actionsSection}>
              <h2>Quick Actions</h2>
              <div className={styles.actionButtons}>
                <button onClick={handleLaunchCycle} className={`${styles.actionBtn} ${styles.primary}`}>
                  Launch New Evaluation Cycle
                </button>
                <button className={`${styles.actionBtn} ${styles.secondary}`}>
                  Manage Users
                </button>
                <button className={`${styles.actionBtn} ${styles.secondary}`}>
                  View Reports
                </button>
              </div>
            </section>

            {/* Current Evaluation Cycles */}
            <section className={styles.cyclesSection}>
              <h2>Current Evaluation Cycles</h2>
              <div className={styles.cyclesList}>
                {dashboardData?.currentCycles?.length > 0 ? (
                  dashboardData.currentCycles.map(cycle => (
                    <div key={cycle.id} className={styles.cycleCard}>
                      <h4>{cycle.name}</h4>
                      <p>Status: {cycle.status}</p>
                      <p>Participants: {cycle.participantCount}</p>
                      <p>Deadline: {new Date(cycle.endDate).toLocaleDateString()}</p>
                    </div>
                  ))
                ) : (
                  <p>No active evaluation cycles</p>
                )}
              </div>
            </section>
          </main>
        </div>
      </>
    </ProtectedRoute>
    {showChat && <ChatInterface onClose={() => setShowChat(false)} />}
    </div>
  );
}