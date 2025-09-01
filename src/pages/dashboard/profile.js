// pages/dashboard/profile.js
import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useAuth } from '../../contexts/AuthContext';
import { apiService } from '../../services/api';
import ProtectedRoute from '../../contexts/AuthContext';
import styles from '../../styles/Profile.module.css'

export default function ProfileManagement() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('personal');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [profileData, setProfileData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    emergencyContact: {
      name: '',
      relationship: '',
      phone: '',
      email: ''
    },
    // Professional Information
    employeeId: '',
    department: '',
    position: '',
    hireDate: '',
    // Education
    education: [],
    certifications: [],
    skills: []
  });

  useEffect(() => {
    if (user) {
      // Initialize form data with user data
      setProfileData(prev => ({
        ...prev,
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
        dateOfBirth: user.dateOfBirth || '',
        gender: user.gender || '',
        address: user.address || '',
        employeeId: user.employeeId || '',
        department: user.department || '',
        position: user.position || '',
        hireDate: user.hireDate || '',
        emergencyContact: user.emergencyContact || {
          name: '',
          relationship: '',
          phone: '',
          email: ''
        },
        education: user.education || [],
        certifications: user.certifications || [],
        skills: user.skills || []
      }));
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEmergencyContactChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      emergencyContact: {
        ...prev.emergencyContact,
        [name]: value
      }
    }));
  };

  const handleAddEducation = () => {
    setProfileData(prev => ({
      ...prev,
      education: [...prev.education, {
        institution: '',
        degree: '',
        fieldOfStudy: '',
        graduationYear: '',
        gpa: ''
      }]
    }));
  };

  const handleEducationChange = (index, field, value) => {
    const updatedEducation = [...profileData.education];
    updatedEducation[index][field] = value;
    setProfileData(prev => ({
      ...prev,
      education: updatedEducation
    }));
  };

  const handleRemoveEducation = (index) => {
    setProfileData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  const handleAddCertification = () => {
    setProfileData(prev => ({
      ...prev,
      certifications: [...prev.certifications, {
        name: '',
        issuingOrganization: '',
        issueDate: '',
        expirationDate: ''
      }]
    }));
  };

  const handleCertificationChange = (index, field, value) => {
    const updatedCertifications = [...profileData.certifications];
    updatedCertifications[index][field] = value;
    setProfileData(prev => ({
      ...prev,
      certifications: updatedCertifications
    }));
  };

  const handleRemoveCertification = (index) => {
    setProfileData(prev => ({
      ...prev,
      certifications: prev.certifications.filter((_, i) => i !== index)
    }));
  };

  const handleAddSkill = () => {
    setProfileData(prev => ({
      ...prev,
      skills: [...prev.skills, '']
    }));
  };

  const handleSkillChange = (index, value) => {
    const updatedSkills = [...profileData.skills];
    updatedSkills[index] = value;
    setProfileData(prev => ({
      ...prev,
      skills: updatedSkills
    }));
  };

  const handleRemoveSkill = (index) => {
    setProfileData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      // This would be an API call to update the user profile
      await apiService.updateUser(user.id, profileData);
      setSuccess('Profile updated successfully!');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Failed to update profile. Please try again.');
      console.error('Profile update error:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = () => {
    // Will implement password change modal
    console.log('Change password');
  };

  return (
    <ProtectedRoute requiredRole={['employee', 'supervisor', 'admin']}>
      <>
        <Head>
          <title>Profile Management - Performance Evaluation System</title>
        </Head>

        <div className={styles.profileManagement}>
          {/* Header with Navigation */}
          <header className={styles.dashboardHeader}>
            <div className={styles.headerContent}>
              <div className={styles.headerLeft}>
                <h1>Profile Management</h1>
              </div>
              <div className={styles.headerRight}>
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
                className={activeTab === 'personal' ? `${styles.navBtn} ${styles.active}` : styles.navBtn}
                onClick={() => setActiveTab('personal')}
              >
                Personal Info
              </button>
              <button 
                className={activeTab === 'professional' ? `${styles.navBtn} ${styles.active}` : styles.navBtn}
                onClick={() => setActiveTab('professional')}
              >
                Professional
              </button>
              <button 
                className={activeTab === 'education' ? `${styles.navBtn} ${styles.active}` : styles.navBtn}
                onClick={() => setActiveTab('education')}
              >
                Education
              </button>
              <button 
                className={activeTab === 'skills' ? `${styles.navBtn} ${styles.active}` : styles.navBtn}
                onClick={() => setActiveTab('skills')}
              >
                Skills & Certifications
              </button>
            </nav>
          </header>

          <main className={styles.dashboardMain}>
            {error && (
              <div className={styles.errorBanner}>
                {error}
              </div>
            )}

            {success && (
              <div className={styles.successBanner}>
                {success}
              </div>
            )}

            <form onSubmit={handleSaveProfile} className={styles.profileForm}>
              {/* Personal Information Tab */}
              {activeTab === 'personal' && (
                <div className={styles.tabContent}>
                  <h2>Personal Information</h2>
                  
                  <div className={styles.formSection}>
                    <h3>Basic Details</h3>
                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label htmlFor="firstName">First Name *</label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          value={profileData.firstName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label htmlFor="lastName">Last Name *</label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={profileData.lastName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label htmlFor="email">Email Address *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={profileData.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label htmlFor="phone">Phone Number</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={profileData.phone}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>

                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label htmlFor="dateOfBirth">Date of Birth</label>
                        <input
                          type="date"
                          id="dateOfBirth"
                          name="dateOfBirth"
                          value={profileData.dateOfBirth}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label htmlFor="gender">Gender</label>
                        <select
                          id="gender"
                          name="gender"
                          value={profileData.gender}
                          onChange={handleInputChange}
                        >
                          <option value="">Select Gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                          <option value="prefer-not-to-say">Prefer not to say</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className={styles.formSection}>
                    <h3>Address</h3>
                    <div className={styles.formGroup}>
                      <label htmlFor="address">Full Address</label>
                      <textarea
                        id="address"
                        name="address"
                        value={profileData.address}
                        onChange={handleInputChange}
                        rows="3"
                        placeholder="Enter your complete address"
                      />
                    </div>
                  </div>

                  <div className={styles.formSection}>
                    <h3>Emergency Contact</h3>
                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label htmlFor="emergencyName">Full Name</label>
                        <input
                          type="text"
                          id="emergencyName"
                          name="name"
                          value={profileData.emergencyContact.name}
                          onChange={handleEmergencyContactChange}
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label htmlFor="emergencyRelationship">Relationship</label>
                        <input
                          type="text"
                          id="emergencyRelationship"
                          name="relationship"
                          value={profileData.emergencyContact.relationship}
                          onChange={handleEmergencyContactChange}
                        />
                      </div>
                    </div>

                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label htmlFor="emergencyPhone">Phone Number</label>
                        <input
                          type="tel"
                          id="emergencyPhone"
                          name="phone"
                          value={profileData.emergencyContact.phone}
                          onChange={handleEmergencyContactChange}
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label htmlFor="emergencyEmail">Email Address</label>
                        <input
                          type="email"
                          id="emergencyEmail"
                          name="email"
                          value={profileData.emergencyContact.email}
                          onChange={handleEmergencyContactChange}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Professional Information Tab */}
              {activeTab === 'professional' && (
                <div className={styles.tabContent}>
                  <h2>Professional Information</h2>
                  
                  <div className={styles.formSection}>
                    <h3>Employment Details</h3>
                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label htmlFor="employeeId">Employee ID</label>
                        <input
                          type="text"
                          id="employeeId"
                          name="employeeId"
                          value={profileData.employeeId}
                          onChange={handleInputChange}
                          disabled
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label htmlFor="department">Department</label>
                        <input
                          type="text"
                          id="department"
                          name="department"
                          value={profileData.department}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>

                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label htmlFor="position">Position</label>
                        <input
                          type="text"
                          id="position"
                          name="position"
                          value={profileData.position}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label htmlFor="hireDate">Hire Date</label>
                        <input
                          type="date"
                          id="hireDate"
                          name="hireDate"
                          value={profileData.hireDate}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                  </div>

                  <div className={styles.formSection}>
                    <h3>Account Security</h3>
                    <div className={styles.securityActions}>
                      <button 
                        type="button" 
                        className={`${styles.actionBtn} ${styles.secondary}`}
                        onClick={handleChangePassword}
                      >
                        Change Password
                      </button>
                      <button 
                        type="button" 
                        className={`${styles.actionBtn} ${styles.secondary}`}
                        onClick={() => console.log('Enable two-factor authentication')}
                      >
                        Two-Factor Authentication
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Education Tab */}
              {activeTab === 'education' && (
                <div className={styles.tabContent}>
                  <h2>Education Background</h2>
                  
                  <div className={styles.formSection}>
                    <div className={styles.sectionHeader}>
                      <h3>Education History</h3>
                      <button 
                        type="button" 
                        className={`${styles.actionBtn} ${styles.secondary}`}
                        onClick={handleAddEducation}
                      >
                        Add Education
                      </button>
                    </div>

                    {profileData.education.map((edu, index) => (
                      <div key={index} className={styles.educationItem}>
                        <div className={styles.itemHeader}>
                          <h4>Education #{index + 1}</h4>
                          <button 
                            type="button" 
                            className={styles.removeBtn}
                            onClick={() => handleRemoveEducation(index)}
                          >
                            Remove
                          </button>
                        </div>
                        
                        <div className={styles.formRow}>
                          <div className={styles.formGroup}>
                            <label htmlFor={`institution-${index}`}>Institution</label>
                            <input
                              type="text"
                              id={`institution-${index}`}
                              value={edu.institution}
                              onChange={(e) => handleEducationChange(index, 'institution', e.target.value)}
                              placeholder="University or College name"
                            />
                          </div>
                          <div className={styles.formGroup}>
                            <label htmlFor={`degree-${index}`}>Degree</label>
                            <input
                              type="text"
                              id={`degree-${index}`}
                              value={edu.degree}
                              onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                              placeholder="e.g., Bachelor of Science"
                            />
                          </div>
                        </div>

                        <div className={styles.formRow}>
                          <div className={styles.formGroup}>
                            <label htmlFor={`fieldOfStudy-${index}`}>Field of Study</label>
                            <input
                              type="text"
                              id={`fieldOfStudy-${index}`}
                              value={edu.fieldOfStudy}
                              onChange={(e) => handleEducationChange(index, 'fieldOfStudy', e.target.value)}
                              placeholder="e.g., Computer Science"
                            />
                          </div>
                          <div className={styles.formGroup}>
                            <label htmlFor={`graduationYear-${index}`}>Graduation Year</label>
                            <input
                              type="number"
                              id={`graduationYear-${index}`}
                              value={edu.graduationYear}
                              onChange={(e) => handleEducationChange(index, 'graduationYear', e.target.value)}
                              min="1950"
                              max="2030"
                            />
                          </div>
                        </div>

                        <div className={styles.formGroup}>
                          <label htmlFor={`gpa-${index}`}>GPA</label>
                          <input
                            type="number"
                            id={`gpa-${index}`}
                            value={edu.gpa}
                            onChange={(e) => handleEducationChange(index, 'gpa', e.target.value)}
                            step="0.01"
                            min="0"
                            max="4.0"
                            placeholder="4.0"
                          />
                        </div>
                      </div>
                    ))}

                    {profileData.education.length === 0 && (
                      <div className={styles.emptyState}>
                        <p>No education history added yet.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Skills & Certifications Tab */}
              {activeTab === 'skills' && (
                <div className={styles.tabContent}>
                  <h2>Skills & Certifications</h2>
                  
                  <div className={styles.formSection}>
                    <div className={styles.sectionHeader}>
                      <h3>Skills</h3>
                      <button 
                        type="button" 
                        className={`${styles.actionBtn} ${styles.secondary}`}
                        onClick={handleAddSkill}
                      >
                        Add Skill
                      </button>
                    </div>

                    {profileData.skills.map((skill, index) => (
                      <div key={index} className={styles.skillItem}>
                        <div className={styles.formGroup}>
                          <label htmlFor={`skill-${index}`}>Skill #{index + 1}</label>
                          <div className={styles.inputWithAction}>
                            <input
                              type="text"
                              id={`skill-${index}`}
                              value={skill}
                              onChange={(e) => handleSkillChange(index, e.target.value)}
                              placeholder="e.g., JavaScript, Project Management"
                            />
                            <button 
                              type="button" 
                              className={styles.removeBtn}
                              onClick={() => handleRemoveSkill(index)}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}

                    {profileData.skills.length === 0 && (
                      <div className={styles.emptyState}>
                        <p>No skills added yet.</p>
                      </div>
                    )}
                  </div>

                  <div className={styles.formSection}>
                    <div className={styles.sectionHeader}>
                      <h3>Certifications</h3>
                      <button 
                        type="button" 
                        className={`${styles.actionBtn} ${styles.secondary}`}
                        onClick={handleAddCertification}
                      >
                        Add Certification
                      </button>
                    </div>

                    {profileData.certifications.map((cert, index) => (
                      <div key={index} className={styles.certificationItem}>
                        <div className={styles.itemHeader}>
                          <h4>Certification #{index + 1}</h4>
                          <button 
                            type="button" 
                            className={styles.removeBtn}
                            onClick={() => handleRemoveCertification(index)}
                          >
                            Remove
                          </button>
                        </div>
                        
                        <div className={styles.formRow}>
                          <div className={styles.formGroup}>
                            <label htmlFor={`certName-${index}`}>Certification Name</label>
                            <input
                              type="text"
                              id={`certName-${index}`}
                              value={cert.name}
                              onChange={(e) => handleCertificationChange(index, 'name', e.target.value)}
                              placeholder="e.g., AWS Certified Solutions Architect"
                            />
                          </div>
                          <div className={styles.formGroup}>
                            <label htmlFor={`issuingOrg-${index}`}>Issuing Organization</label>
                            <input
                              type="text"
                              id={`issuingOrg-${index}`}
                              value={cert.issuingOrganization}
                              onChange={(e) => handleCertificationChange(index, 'issuingOrganization', e.target.value)}
                              placeholder="e.g., Amazon Web Services"
                            />
                          </div>
                        </div>

                        <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label htmlFor={`issueDate-${index}`}>Issue Date</label>
                        <input
                          type="date"
                          id={`issueDate-${index}`}
                          value={cert.issueDate}
                          onChange={(e) => handleCertificationChange(index, 'issueDate', e.target.value)}
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label htmlFor={`expirationDate-${index}`}>Expiration Date</label>
                        <input
                          type="date"
                          id={`expirationDate-${index}`}
                          value={cert.expirationDate}
                          onChange={(e) => handleCertificationChange(index, 'expirationDate', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
                
                {profileData.certifications.length === 0 && (
                  <div className={styles.emptyState}>
                    <p>No certifications added yet.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className={styles.formActions}>
            <button 
              type="submit" 
              className={`${styles.actionBtn} ${styles.primary} ${styles.large}`}
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </main>
    </div>
  </>
</ProtectedRoute>
  );
}