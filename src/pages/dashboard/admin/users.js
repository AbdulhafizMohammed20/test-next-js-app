// pages/dashboard/admin/users.js

import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useAuth } from '../../../contexts/AuthContext';
import { apiService } from '../../../services/api';
import ProtectedRoute from '../../../contexts/AuthContext';
import styles from '../../../styles/user-management.module.css'; // Import the CSS module

export default function UserManagement() {
  const { user, logout } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const usersData = await apiService.getUsers();
      setUsers(usersData);
    } catch (error) {
      setError('Failed to load users');
      console.error('Users error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = () => {
    setShowAddUserModal(true);
  };

  const handleDeactivateUser = async (userId) => {
    if (!confirm('Are you sure you want to deactivate this user?')) {
      return;
    }

    try {
      await apiService.deactivateUser(userId);
      setUsers(users.map(user =>
        user.id === userId ? { ...user, status: 'inactive' } : user
      ));
    } catch (error) {
      setError('Failed to deactivate user');
    }
  };

  const handleAssignSupervisor = (user) => {
    setSelectedUser(user);
    // Will implement supervisor assignment modal
    console.log('Assign supervisor:', user);
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner}></div>
        <p>Loading users...</p>
      </div>
    );
  }

  return (
    <ProtectedRoute requiredRole={['admin', 'super_admin']}>
      <>
        <Head>
          <title>User Management - Performance Evaluation System</title>
        </Head>

        <div className={styles.userManagement}>
          <header className={styles.dashboardHeader}>
            <div className={styles.headerContent}>
              <h1>User Management</h1>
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

            <div className={styles.pageHeader}>
              <h2>All Users</h2>
              <button onClick={handleAddUser} className={styles.addUserBtn}>
                Add New User
              </button>
            </div>

            <div className={styles.usersTableContainer}>
              <table className={styles.usersTable}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Department</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>
                        <div className={styles.userInfo}>
                          {user.profilePicture && (
                            <img src={user.profilePicture} alt={user.name} className={styles.userAvatar} />
                          )}
                          <span>{user.name}</span>
                        </div>
                      </td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`${styles.roleBadge} ${styles[user.role]}`}>
                          {user.role}
                        </span>
                      </td>
                      <td>{user.department || 'N/A'}</td>
                      <td>
                        <span className={`${styles.statusBadge} ${styles[user.status]}`}>
                          {user.status}
                        </span>
                      </td>
                      <td>
                        <div className={styles.actionButtons}>
                          <button className={`${styles.actionBtn} ${styles.edit}`}>Edit</button>
                          {user.role === 'employee' && (
                            <button
                              className={`${styles.actionBtn} ${styles.assign}`}
                              onClick={() => handleAssignSupervisor(user)}
                            >
                              Assign Supervisor
                            </button>
                          )}
                          {user.status === 'active' && (
                            <button
                              className={`${styles.actionBtn} ${styles.deactivate}`}
                              onClick={() => handleDeactivateUser(user.id)}
                            >
                              Deactivate
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {users.length === 0 && !loading && (
              <div className={styles.emptyState}>
                <p>No users found</p>
              </div>
            )}
          </main>

          {/* Add User Modal (to be implemented) */}
          {showAddUserModal && (
            <div className={styles.modalOverlay}>
              <div className={styles.modal}>
                <div className={styles.modalHeader}>
                  <h3>Add New User</h3>
                  <button onClick={() => setShowAddUserModal(false)} className={styles.closeBtn}>×</button>
                </div>
                <div className={styles.modalContent}>
                  <p>User creation form will be implemented here</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </>
    </ProtectedRoute>
  );
}