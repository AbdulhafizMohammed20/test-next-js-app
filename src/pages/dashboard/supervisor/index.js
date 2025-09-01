// pages/dashboard/supervisor/index.js
import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useAuth } from '../../../contexts/AuthContext';
import { apiService } from '../../../services/api';
import ProtectedRoute from '../../../contexts/AuthContext';
import styles from '../../../styles/SupervisorDashboard.module.css'
import NotificationBell from '../../../components/NotificationBell'
import ChatInterface from '../../components/ChatInterface';

export default function SupervisorDashboard() {
  const { user, logout } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('team');
  const [selectedTeamMember, setSelectedTeamMember] = useState(null);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const data = await apiService.getSupervisorDashboard();
      setDashboardData(data);
    } catch (error) {
      setError('Failed to load dashboard data');
      console.error('Dashboard error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEvaluateEmployee = (employee) => {
    setSelectedTeamMember(employee);
    console.log('Evaluate employee:', employee);
    // Would open evaluation modal or navigate to evaluation page
  };

  const handleSendReminder = (employeeId) => {
    console.log('Send reminder to:', employeeId);
    // API call to send reminder
  };

  const handleViewDetails = (employee) => {
    console.log('View details:', employee);
    // Navigate to employee detail page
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
    <ProtectedRoute requiredRole={['supervisor']}>
      <>
        <Head>
          <title>Supervisor Dashboard - Performance Evaluation System</title>
        </Head>

        <div className={styles.supervisorDashboard}>
          {/* Header with Navigation */}
          <header className={styles.dashboardHeader}>
            <div className={styles.headerContent}>
              <div className={styles.headerLeft}>
                <h1>Supervisor Dashboard</h1>
                <span className={styles.teamInfo}>
                  Team: {dashboardData?.teamName || 'My Team'} • 
                  Members: {dashboardData?.teamMembers?.length || 0}
                </span>
              </div>
              <div className={styles.headerRight}>
                <div className={styles.notificationBell}>
                  <span className={styles.badge}>{dashboardData?.notifications?.length || 0}</span>
                  🔔
                </div>
                <div className={styles.messagesIcon}>
                  <span className={styles.badge}>{dashboardData?.unreadMessages || 0}</span>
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
                className={activeTab === 'team' ? `${styles.navBtn} ${styles.active}` : styles.navBtn}
                onClick={() => setActiveTab('team')}
              >
                My Team
              </button>
              <button 
                className={activeTab === 'evaluations' ? `${styles.navBtn} ${styles.active}` : styles.navBtn}
                onClick={() => setActiveTab('evaluations')}
              >
                Evaluations
              </button>
              <button 
                className={activeTab === 'reports' ? `${styles.navBtn} ${styles.active}` : styles.navBtn}
                onClick={() => setActiveTab('reports')}
              >
                Reports
              </button>
              <button 
                className={activeTab === 'messages' ? `${styles.navBtn} ${styles.active}` : styles.navBtn}
                onClick={() => setActiveTab('messages')}
              >
                Messages
              </button>
            </nav>
          </header>

          <main className={styles.dashboardMain}>
            {error && (
              <div className={styles.errorBanner}>
                {error}
              </div>
            )}

            {/* Team Overview Tab */}
            {activeTab === 'team' && (
              <div className={styles.tabContent}>
                {/* Team Summary */}
                <section className={styles.teamSummary}>
                  <h2>Team Overview</h2>
                  <div className={styles.summaryCards}>
                    <div className={styles.summaryCard}>
                      <h3>Team Members</h3>
                      <p className={styles.stat}>{dashboardData?.teamMembers?.length || 0}</p>
                    </div>
                    <div className={styles.summaryCard}>
                      <h3>Pending Evaluations</h3>
                      <p className={styles.stat}>{dashboardData?.pendingEvaluations || 0}</p>
                    </div>
                    <div className={styles.summaryCard}>
                      <h3>Completion Rate</h3>
                      <p className={styles.stat}>{dashboardData?.completionRate || 0}%</p>
                    </div>
                    <div className={styles.summaryCard}>
                      <h3>Avg. Performance</h3>
                      <p className={styles.stat}>{dashboardData?.averagePerformance || 0}/100</p>
                    </div>
                  </div>
                </section>

                {/* Team Members List */}
                <section className={styles.teamMembers}>
                  <div className={styles.sectionHeader}>
                    <h3>Team Members</h3>
                    <button className={`${styles.actionBtn} ${styles.secondary}`}>
                      Manage Team
                    </button>
                  </div>
                  
                  <div className={styles.membersGrid}>
                    {dashboardData?.teamMembers?.map((member) => (
                      <div key={member.id} className={styles.memberCard}>
                        <div className={styles.memberHeader}>
                          <img 
                            src={member.profilePicture || '/default-avatar.png'} 
                            alt={member.name}
                            className={styles.memberAvatar}
                          />
                          <div className={styles.memberInfo}>
                            <h4>{member.name}</h4>
                            <p>{member.position}</p>
                            <span className={`${styles.statusBadge} ${styles[member.evaluationStatus]}`}>
                              {member.evaluationStatus}
                            </span>
                          </div>
                        </div>
                        
                        <div className={styles.memberStats}>
                          <div className={styles.stat}>
                            <label>Current Score</label>
                            <span className={styles.score}>{member.currentScore || 'N/A'}</span>
                          </div>
                          <div className={styles.stat}>
                            <label>Progress</label>
                            <div className={styles.progressBar}>
                              <div 
                                className={styles.progressFill}
                                style={{ width: `${member.evaluationProgress || 0}%` }}
                              ></div>
                            </div>
                            <span>{member.evaluationProgress || 0}%</span>
                          </div>
                        </div>

                        <div className={styles.memberActions}>
                          {member.evaluationStatus === 'pending-review' && (
                            <button 
                              className={`${styles.actionBtn} ${styles.primary}`}
                              onClick={() => handleEvaluateEmployee(member)}
                            >
                              Evaluate
                            </button>
                          )}
                          {member.evaluationStatus === 'not-started' && (
                            <button 
                              className={`${styles.actionBtn} ${styles.secondary}`}
                              onClick={() => handleSendReminder(member.id)}
                            >
                              Send Reminder
                            </button>
                          )}
                          <button 
                            className={`${styles.actionBtn} ${styles.text}`}
                            onClick={() => handleViewDetails(member)}
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Team Performance Chart */}
                <section className={styles.teamPerformance}>
                  <h3>Team Performance Distribution</h3>
                  <div className={styles.performanceChart}>
                    {/* Simple performance distribution chart */}
                    <div className={styles.chartBars}>
                      {['Excellent', 'Good', 'Average', 'Needs Improvement', 'Poor'].map((category) => (
                        <div key={category} className={styles.chartBar}>
                          <div className={styles.barLabel}>{category}</div>
                          <div className={styles.barContainer}>
                            <div 
                              className={styles.barFill}
                              style={{ 
                                width: `${dashboardData?.performanceDistribution?.[category.toLowerCase().replace(' ', '-')] || 0}%` 
                              }}
                            ></div>
                          </div>
                          <div className={styles.barValue}>
                            {dashboardData?.performanceDistribution?.[category.toLowerCase().replace(' ', '-')] || 0}%
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            )}

            {/* Evaluations Tab */}
            {activeTab === 'evaluations' && (
              <div className={styles.tabContent}>
                <h2>Evaluation Management</h2>
                
                {/* Current Evaluation Cycle */}
                <section className={styles.evaluationCycle}>
                  <h3>Current Evaluation Cycle</h3>
                  <div className={styles.cycleCard}>
                    <div className={styles.cycleInfo}>
                      <h4>{dashboardData?.currentCycle?.name || 'Q1 2024 Evaluation'}</h4>
                      <p>Deadline: {dashboardData?.currentCycle?.deadline ? new Date(dashboardData.currentCycle.deadline).toLocaleDateString() : '2024-03-31'}</p>
                      <div className={styles.progressContainer}>
                        <div className={styles.progressBar}>
                          <div 
                            className={styles.progressFill}
                            style={{ width: `${dashboardData?.currentCycle?.teamProgress || 0}%` }}
                          ></div>
                        </div>
                        <span>Team Progress: {dashboardData?.currentCycle?.teamProgress || 0}%</span>
                      </div>
                    </div>
                    <div className={styles.cycleActions}>
                      <button className={`${styles.actionBtn} ${styles.primary}`}>
                        View All Evaluations
                      </button>
                      <button className={`${styles.actionBtn} ${styles.secondary}`}>
                        Download Reports
                      </button>
                    </div>
                  </div>
                </section>

                {/* Evaluation Status */}
                <section className={styles.evaluationStatus}>
                  <h3>Evaluation Status</h3>
                  <div className={styles.statusTable}>
                    <div className={styles.tableHeader}>
                      <span>Employee</span>
                      <span>Status</span>
                      <span>Progress</span>
                      <span>Actions</span>
                    </div>
                    {dashboardData?.teamMembers?.map((member) => (
                      <div key={member.id} className={styles.tableRow}>
                        <div className={styles.employeeCell}>
                          <img 
                            src={member.profilePicture || '/default-avatar.png'} 
                            alt={member.name}
                            className={styles.avatarSmall}
                          />
                          <span>{member.name}</span>
                        </div>
                        <div className={styles.statusCell}>
                          <span className={`${styles.statusBadge} ${styles[member.evaluationStatus]}`}>
                            {member.evaluationStatus}
                          </span>
                        </div>
                        <div className={styles.progressCell}>
                          <div className={styles.progressBar}>
                            <div 
                              className={styles.progressFill}
                              style={{ width: `${member.evaluationProgress || 0}%` }}
                            ></div>
                          </div>
                          <span>{member.evaluationProgress || 0}%</span>
                        </div>
                        <div className={styles.actionsCell}>
                          {member.evaluationStatus === 'pending-review' && (
                            <button 
                              className={`${styles.actionBtn} ${styles.primary} ${styles.small}`}
                              onClick={() => handleEvaluateEmployee(member)}
                            >
                              Evaluate
                            </button>
                          )}
                          {member.evaluationStatus === 'not-started' && (
                            <button 
                              className={`${styles.actionBtn} ${styles.secondary} ${styles.small}`}
                              onClick={() => handleSendReminder(member.id)}
                            >
                              Remind
                            </button>
                          )}
                          <button 
                            className={`${styles.actionBtn} ${styles.text} ${styles.small}`}
                            onClick={() => handleViewDetails(member)}
                          >
                            View
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* Reports Tab */}
            {activeTab === 'reports' && (
              <div className={styles.tabContent}>
                <h2>Performance Reports</h2>
                
                <div className={styles.reportsGrid}>
                  <div className={styles.reportCard}>
                    <h4>Team Summary Report</h4>
                    <p>Overall team performance and metrics</p>
                    <button className={`${styles.actionBtn} ${styles.primary}`}>
                      Generate Report
                    </button>
                  </div>
                  
                  <div className={styles.reportCard}>
                    <h4>Individual Evaluations</h4>
                    <p>Detailed individual performance reports</p>
                    <button className={`${styles.actionBtn} ${styles.primary}`}>
                      View All
                    </button>
                  </div>
                  
                  <div className={styles.reportCard}>
                    <h4>Comparative Analysis</h4>
                    <p>Compare team members' performance</p>
                    <button className={`${styles.actionBtn} ${styles.primary}`}>
                      Generate Analysis
                    </button>
                  </div>
                  
                  <div className={styles.reportCard}>
                    <h4>Historical Trends</h4>
                    <p>Performance trends over time</p>
                    <button className={`${styles.actionBtn} ${styles.primary}`}>
                      View Trends
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Messages Tab */}
            {activeTab === 'messages' && (
              <div className={styles.tabContent}>
                <h2>Team Messages</h2>
                
                <div className={styles.messagesContainer}>
                  <div className={styles.messagesList}>
                    <h4>Recent Conversations</h4>
                    {dashboardData?.recentConversations?.map((conversation) => (
                      <div key={conversation.id} className={styles.conversationItem}>
                        <img 
                          src={conversation.avatar || '/default-avatar.png'} 
                          alt={conversation.name}
                          className={styles.avatar}
                        />
                        <div className={styles.conversationInfo}>
                          <h5>{conversation.name}</h5>
                          <p className={styles.lastMessage}>{conversation.lastMessage}</p>
                          <span className={styles.timestamp}>{conversation.timestamp}</span>
                        </div>
                        {conversation.unread > 0 && (
                          <span className={styles.unreadBadge}>{conversation.unread}</span>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  <div className={styles.messageComposer}>
                    <h4>New Message</h4>
                    <div className={styles.composerForm}>
                      <select className={styles.formInput}>
                        <option>Select Team Member</option>
                        {dashboardData?.teamMembers?.map((member) => (
                          <option key={member.id} value={member.id}>
                            {member.name}
                          </option>
                        ))}
                      </select>
                      <textarea 
                        className={styles.formInput}
                        placeholder="Type your message here..."
                        rows="4"
                      ></textarea>
                      <button className={`${styles.actionBtn} ${styles.primary}`}>
                        Send Message
                      </button>
                    </div>
                  </div>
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