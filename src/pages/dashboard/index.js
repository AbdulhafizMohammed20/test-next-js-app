// pages/dashboard/index.js
import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useAuth } from '../../contexts/AuthContext';
import { apiService } from '../../services/api';
import {ProtectedRoute} from '../../contexts/AuthContext';
import styles from '../../styles/EmployeeDashboard.module.css'
import NotificationBell from '../../components/NotificationBell';
import ChatInterface from '../../components/ChatInterface';


export default function EmployeeDashboard() {
  const { user, logout } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // This endpoint would need to be added to api.js
      const data = await apiService.getEmployeeDashboard();
      setDashboardData(data);
    } catch (error) {
      setError('Failed to load dashboard data');
      console.error('Dashboard error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStartEvaluation = () => {
    // Navigate to self-evaluation page
    console.log('Start self-evaluation');
  };

  const handleCompletePeerEvaluation = (evaluationId) => {
    // Navigate to peer evaluation form
    console.log('Complete peer evaluation:', evaluationId);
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
    <ProtectedRoute requiredRole={['employee']}>
      <>
        <Head>
          <title>Employee Dashboard - Performance Evaluation System</title>
        </Head>

        <div className={styles.employeeDashboard}>
          {/* Header with Navigation */}
          <header className={styles.dashboardHeader}>
            <div className={styles.headerContent}>
              <div className={styles.headerLeft}>
                <h1>Employee Dashboard</h1>
              </div>
              <div className={styles.headerRight}>
                <div className={styles.notificationBell}>
                  <span className={styles.badge}>3</span>
                  🔔
                </div>
                <div className={styles.messagesIcon}>
                  <span className={styles.badge}>1</span>
                  💬
                </div>
                <div className={styles.userMenu}>
                  <img 
                    src={user?.profilePicture || '/default-avatar.png'} 
                    alt={user?.name}
                    className={styles.userAvatar}
                  />
                  <span className={styles.userName}>{user?.name}</span>
                  <button onClick={logout} className={styles.logoutBtn}>Logout</button>
                </div>
              </div>
            </div>
            
            {/* Navigation Tabs */}
            <nav className={styles.dashboardNav}>
              <button 
                className={activeTab === 'overview' ? `${styles.navBtn} ${styles.active}` : styles.navBtn}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button 
                className={activeTab === 'performance' ? `${styles.navBtn} ${styles.active}` : styles.navBtn}
                onClick={() => setActiveTab('performance')}
              >
                My Performance
              </button>
              <button 
                className={activeTab === 'feedback' ? `${styles.navBtn} ${styles.active}` : styles.navBtn}
                onClick={() => setActiveTab('feedback')}
              >
                View Feedback
              </button>
              <button 
                className={activeTab === 'profile' ? `${styles.navBtn} ${styles.active}` : styles.navBtn}
                onClick={() => setActiveTab('profile')}
              >
                My Profile
              </button>
            </nav>
          </header>

          <main className={styles.dashboardMain}>
            {error && (
              <div className={styles.errorBanner}>
                {error}
              </div>
            )}

            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className={styles.tabContent}>
                {/* Welcome Section */}
                <section className={styles.welcomeSection}>
                  <h2>Welcome back, {user?.name}!</h2>
                  <p>Here's your current performance overview and pending actions.</p>
                </section>

                {/* Current Evaluation Status */}
                <section className={styles.evaluationStatus}>
                  <h3>Current Evaluation Status</h3>
                  <div className={styles.statusCard}>
                    <div className={styles.statusInfo}>
                      <h4>{dashboardData?.currentEvaluation?.cycleName || 'Q1 2024 Evaluation'}</h4>
                      <div className={`${styles.statusBadge} ${styles[dashboardData?.currentEvaluation?.status?.replace(/-/g, '')]}`}>
                        {dashboardData?.currentEvaluation?.status || 'Not Started'}
                      </div>
                      <p>Deadline: {dashboardData?.currentEvaluation?.deadline ? new Date(dashboardData.currentEvaluation.deadline).toLocaleDateString() : '2024-03-31'}</p>
                      <div className={styles.progressBar}>
                        <div 
                          className={styles.progressFill}
                          style={{ width: `${dashboardData?.currentEvaluation?.progress || 0}%` }}
                        ></div>
                      </div>
                      <span className={styles.progressText}>{dashboardData?.currentEvaluation?.progress || 0}% Complete</span>
                    </div>
                    
                    {dashboardData?.currentEvaluation?.status === 'self-evaluation-pending' && (
                      <button className={`${styles.actionBtn} ${styles.primary} ${styles.large}`} onClick={handleStartEvaluation}>
                        Start Self-Evaluation
                      </button>
                    )}
                  </div>
                </section>

                {/* Action Items */}
                <section className={styles.actionItems}>
                  <h3>Action Items</h3>
                  <div className={styles.actionCards}>
                    {dashboardData?.pendingActions?.map((action, index) => (
                      <div key={index} className={styles.actionCard}>
                        <h4>{action.title}</h4>
                        <p>Due: {new Date(action.dueDate).toLocaleDateString()}</p>
                        {action.type === 'peer-evaluation' ? (
                          <button 
                            className={`${styles.actionBtn} ${styles.secondary}`}
                            onClick={() => handleCompletePeerEvaluation(action.id)}
                          >
                            Complete Evaluation
                          </button>
                        ) : (
                          <button className={`${styles.actionBtn} ${styles.secondary}`}>
                            View Details
                          </button>
                        )}
                      </div>
                    ))}
                    
                    {(!dashboardData?.pendingActions || dashboardData.pendingActions.length === 0) && (
                      <div className={styles.emptyState}>
                        <p>No pending actions. Great job!</p>
                      </div>
                    )}
                  </div>
                </section>

                {/* Quick Stats */}
                <section className={styles.quickStats}>
                  <h3>My Performance at a Glance</h3>
                  <div className={styles.statsGrid}>
                    <div className={styles.statCard}>
                      <h4>Current Score</h4>
                      <p className={styles.statValue}>{dashboardData?.performance?.currentScore || 'N/A'}</p>
                      <span className={styles.statLabel}>Out of 100</span>
                    </div>
                    <div className={styles.statCard}>
                      <h4>Completed Evaluations</h4>
                      <p className={styles.statValue}>{dashboardData?.stats?.completedEvaluations || 0}</p>
                      <span className={styles.statLabel}>This Year</span>
                    </div>
                    <div className={styles.statCard}>
                      <h4>Goals Achieved</h4>
                      <p className={styles.statValue}>{dashboardData?.goals?.completed || 0}</p>
                      <span className={styles.statLabel}>of {dashboardData?.goals?.total || 0}</span>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {/* Performance Tab */}
            {activeTab === 'performance' && (
              <div className={styles.tabContent}>
                <h2>My Performance History</h2>
                
                {/* Performance Chart */}
                <div className={styles.chartContainer}>
                  <h4>Quarterly Performance Trend</h4>
                  <div className={styles.performanceChart}>
                    {/* Simple bar chart implementation */}
                    {dashboardData?.performance?.historicalData?.map((item, index) => (
                      <div key={index} className={styles.chartBar}>
                        <div 
                          className={styles.barFill}
                          style={{ height: `${item.score}%` }}
                          title={`${item.quarter}: ${item.score}`}
                        ></div>
                        <span className={styles.barLabel}>{item.quarter}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Evaluations */}
                <div className={styles.evaluationsList}>
                  <h4>Recent Evaluations</h4>
                  {dashboardData?.recentEvaluations?.map((evaluation) => (
                    <div key={evaluation.id} className={styles.evaluationItem}>
                      <div className={styles.evaluationHeader}>
                        <h5>{evaluation.cycleName}</h5>
                        <span className={styles.scoreBadge}>{evaluation.finalScore}/100</span>
                      </div>
                      <p>Completed: {new Date(evaluation.completedDate).toLocaleDateString()}</p>
                      <p>Evaluated by: {evaluation.evaluator}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Feedback Tab */}
            {activeTab === 'feedback' && (
              <div className={styles.tabContent}>
                <h2>My Feedback</h2>
                
                <div className={styles.feedbackContainer}>
                  {dashboardData?.recentFeedback?.map((feedback, index) => (
                    <div key={index} className={styles.feedbackCard}>
                      <div className={styles.feedbackHeader}>
                        <div className={styles.feedbackSource}>
                          <strong>{feedback.from}</strong>
                          <span className={styles.feedbackDate}>
                            {new Date(feedback.date).toLocaleDateString()}
                          </span>
                        </div>
                        {feedback.rating && (
                          <div className={styles.rating}>
                            {'⭐'.repeat(feedback.rating)}
                          </div>
                        )}
                      </div>
                      <p className={styles.feedbackComment}>{feedback.comment}</p>
                    </div>
                  ))}
                  
                  {(!dashboardData?.recentFeedback || dashboardData.recentFeedback.length === 0) && (
                    <div className={styles.emptyState}>
                      <p>No feedback available yet.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className={styles.tabContent}>
                <h2>My Profile</h2>
                
                <div className={styles.profileSection}>
                  <h4>Personal Information</h4>
                  <div className={styles.profileInfo}>
                    <div className={styles.infoRow}>
                      <label>Full Name:</label>
                      <span>{user?.name}</span>
                    </div>
                    <div className={styles.infoRow}>
                      <label>Email:</label>
                      <span>{user?.email}</span>
                    </div>
                    <div className={styles.infoRow}>
                      <label>Position:</label>
                      <span>{user?.position}</span>
                    </div>
                    <div className={styles.infoRow}>
                      <label>Department:</label>
                      <span>{user?.department}</span>
                    </div>
                    <div className={styles.infoRow}>
                      <label>Employee ID:</label>
                      <span>{user?.employeeId}</span>
                    </div>
                  </div>
                </div>

                <div className={styles.profileActions}>
                  <button className={`${styles.actionBtn} ${styles.secondary}`}>
                    Edit Profile Information
                  </button>
                  <button className={`${styles.actionBtn} ${styles.secondary}`}>
                    Change Password
                  </button>
                  <button className={`${styles.actionBtn} ${styles.secondary}`}>
                    Update Emergency Contacts
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </>
    </ProtectedRoute>
    {showChat && <ChatInterface onClose={() => setShowChat(false)} />}
    </div>
  );
}