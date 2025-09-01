import { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import styles from '../styles/Register.module.css';

export default function Register() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState('personal');
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    department: '',
    position: '',
    employeeId: '',
    
    // Educational Background
    educationLevel: '',
    institution: '',
    fieldOfStudy: '',
    graduationYear: '',
    gpa: '',
    certifications: '',
    
    // Emergency Contact
    emergencyName: '',
    emergencyRelationship: '',
    emergencyPhone: '',
    emergencyEmail: '',
    emergencyAddress: '',
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateSection = (section) => {
    const newErrors = {};
    
    if (section === 'personal') {
      if (!formData.firstName) newErrors.firstName = 'First name is required';
      if (!formData.lastName) newErrors.lastName = 'Last name is required';
      if (!formData.email) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email is invalid';
      }
      if (!formData.phone) newErrors.phone = 'Phone number is required';
      if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
      if (!formData.employeeId) newErrors.employeeId = 'Employee ID is required';
      if (!formData.department) newErrors.department = 'Department is required';
      if (!formData.position) newErrors.position = 'Position is required';
    }
    
    else if (section === 'education') {
      if (!formData.educationLevel) newErrors.educationLevel = 'Education level is required';
      if (!formData.institution) newErrors.institution = 'Institution name is required';
      if (!formData.fieldOfStudy) newErrors.fieldOfStudy = 'Field of study is required';
    }
    
    else if (section === 'emergency') {
      if (!formData.emergencyName) newErrors.emergencyName = 'Emergency contact name is required';
      if (!formData.emergencyRelationship) newErrors.emergencyRelationship = 'Relationship is required';
      if (!formData.emergencyPhone) newErrors.emergencyPhone = 'Emergency phone is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (activeSection === 'personal' && validateSection('personal')) {
      setActiveSection('education');
    } else if (activeSection === 'education' && validateSection('education')) {
      setActiveSection('emergency');
    }
  };

  const handleBack = () => {
    if (activeSection === 'education') {
      setActiveSection('personal');
    } else if (activeSection === 'emergency') {
      setActiveSection('education');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateSection('emergency')) {
      setIsSubmitting(true);
      
      try {
        // In a real application, this would be an API call to your backend
        console.log('Submitting registration data:', formData);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // For demonstration purposes, we'll just log and redirect
        // In a real app, you would save to database and create login credentials
        alert('Registration successful! You can now login with your email.');
        router.push('/');
      } catch (error) {
        console.error('Registration error:', error);
        alert('Registration failed. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <>
      <Head>
        <title>Register - Performance Evaluation System</title>
        <meta name="description" content="Create your account" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Head>

      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.logo}>
            <h1>PerfEval</h1>
          </div>
          <nav className={styles.navigation}>
            <button className={styles.loginBtn} onClick={() => router.push('/')}>Back to Home</button>
          </nav>
        </header>

        <main className={styles.registerMain}>
          <div className={styles.registerCard}>
            <div className={styles.progressIndicator}>
              <div className={`${styles.progressStep} ${activeSection === 'personal' ? styles.active : ''} ${activeSection !== 'personal' ? styles.completed : ''}`}>
                <span>1</span>
                <p>Personal Info</p>
              </div>
              <div className={`${styles.progressStep} ${activeSection === 'education' ? styles.active : ''} ${activeSection === 'emergency' ? styles.completed : ''}`}>
                <span>2</span>
                <p>Education</p>
              </div>
              <div className={`${styles.progressStep} ${activeSection === 'emergency' ? styles.active : ''}`}>
                <span>3</span>
                <p>Emergency Contact</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className={styles.registerForm}>
              {activeSection === 'personal' && (
                <div className={styles.formSection}>
                  <h2>Personal Information</h2>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="firstName">First Name *</label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={errors.firstName ? styles.error : ''}
                      />
                      {errors.firstName && <span className={styles.errorText}>{errors.firstName}</span>}
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="lastName">Last Name *</label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={errors.lastName ? styles.error : ''}
                      />
                      {errors.lastName && <span className={styles.errorText}>{errors.lastName}</span>}
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? styles.error : ''}
                      />
                      {errors.email && <span className={styles.errorText}>{errors.email}</span>}
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={errors.phone ? styles.error : ''}
                      />
                      {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="dateOfBirth">Date of Birth *</label>
                      <input
                        type="date"
                        id="dateOfBirth"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        className={errors.dateOfBirth ? styles.error : ''}
                      />
                      {errors.dateOfBirth && <span className={styles.errorText}>{errors.dateOfBirth}</span>}
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="gender">Gender</label>
                      <select
                        id="gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                        <option value="prefer-not-to-say">Prefer not to say</option>
                      </select>
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="employeeId">Employee ID *</label>
                      <input
                        type="text"
                        id="employeeId"
                        name="employeeId"
                        value={formData.employeeId}
                        onChange={handleChange}
                        className={errors.employeeId ? styles.error : ''}
                      />
                      {errors.employeeId && <span className={styles.errorText}>{errors.employeeId}</span>}
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="department">Department *</label>
                      <input
                        type="text"
                        id="department"
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        className={errors.department ? styles.error : ''}
                      />
                      {errors.department && <span className={styles.errorText}>{errors.department}</span>}
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="position">Position *</label>
                      <input
                        type="text"
                        id="position"
                        name="position"
                        value={formData.position}
                        onChange={handleChange}
                        className={errors.position ? styles.error : ''}
                      />
                      {errors.position && <span className={styles.errorText}>{errors.position}</span>}
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="address">Address</label>
                    <textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      rows="3"
                    />
                  </div>

                  <div className={styles.formActions}>
                    <button type="button" onClick={handleNext} className={styles.nextBtn}>
                      Next: Education
                    </button>
                  </div>
                </div>
              )}

              {activeSection === 'education' && (
                <div className={styles.formSection}>
                  <h2>Educational Background</h2>
                  
                  <div className={styles.formGroup}>
                    <label htmlFor="educationLevel">Highest Education Level *</label>
                    <select
                      id="educationLevel"
                      name="educationLevel"
                      value={formData.educationLevel}
                      onChange={handleChange}
                      className={errors.educationLevel ? styles.error : ''}
                    >
                      <option value="">Select Education Level</option>
                      <option value="high-school">High School</option>
                      <option value="diploma">Diploma</option>
                      <option value="associate">Associate Degree</option>
                      <option value="bachelor">Bachelor's Degree</option>
                      <option value="master">Master's Degree</option>
                      <option value="phd">PhD</option>
                    </select>
                    {errors.educationLevel && <span className={styles.errorText}>{errors.educationLevel}</span>}
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="institution">Institution Name *</label>
                      <input
                        type="text"
                        id="institution"
                        name="institution"
                        value={formData.institution}
                        onChange={handleChange}
                        className={errors.institution ? styles.error : ''}
                      />
                      {errors.institution && <span className={styles.errorText}>{errors.institution}</span>}
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="graduationYear">Graduation Year</label>
                      <input
                        type="number"
                        id="graduationYear"
                        name="graduationYear"
                        min="1950"
                        max="2030"
                        value={formData.graduationYear}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="fieldOfStudy">Field of Study *</label>
                    <input
                      type="text"
                      id="fieldOfStudy"
                      name="fieldOfStudy"
                      value={formData.fieldOfStudy}
                      onChange={handleChange}
                      className={errors.fieldOfStudy ? styles.error : ''}
                    />
                    {errors.fieldOfStudy && <span className={styles.errorText}>{errors.fieldOfStudy}</span>}
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="gpa">GPA</label>
                      <input
                        type="number"
                        id="gpa"
                        name="gpa"
                        step="0.01"
                        min="0"
                        max="4.0"
                        value={formData.gpa}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="certifications">Certifications (separate with commas)</label>
                    <textarea
                      id="certifications"
                      name="certifications"
                      value={formData.certifications}
                      onChange={handleChange}
                      rows="3"
                      placeholder="e.g., AWS Certified, PMP, Scrum Master"
                    />
                  </div>

                  <div className={styles.formActions}>
                    <button type="button" onClick={handleBack} className={styles.backBtn}>
                      Back
                    </button>
                    <button type="button" onClick={handleNext} className={styles.nextBtn}>
                      Next: Emergency Contact
                    </button>
                  </div>
                </div>
              )}

              {activeSection === 'emergency' && (
                <div className={styles.formSection}>
                  <h2>Emergency Contact Information</h2>
                  
                  <div className={styles.formGroup}>
                    <label htmlFor="emergencyName">Full Name *</label>
                    <input
                      type="text"
                      id="emergencyName"
                      name="emergencyName"
                      value={formData.emergencyName}
                      onChange={handleChange}
                      className={errors.emergencyName ? styles.error : ''}
                    />
                    {errors.emergencyName && <span className={styles.errorText}>{errors.emergencyName}</span>}
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="emergencyRelationship">Relationship *</label>
                      <select
                        id="emergencyRelationship"
                        name="emergencyRelationship"
                        value={formData.emergencyRelationship}
                        onChange={handleChange}
                        className={errors.emergencyRelationship ? styles.error : ''}
                      >
                        <option value="">Select Relationship</option>
                        <option value="spouse">Spouse</option>
                        <option value="parent">Parent</option>
                        <option value="sibling">Sibling</option>
                        <option value="child">Child</option>
                        <option value="friend">Friend</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.emergencyRelationship && <span className={styles.errorText}>{errors.emergencyRelationship}</span>}
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="emergencyPhone">Phone Number *</label>
                      <input
                        type="tel"
                        id="emergencyPhone"
                        name="emergencyPhone"
                        value={formData.emergencyPhone}
                        onChange={handleChange}
                        className={errors.emergencyPhone ? styles.error : ''}
                      />
                      {errors.emergencyPhone && <span className={styles.errorText}>{errors.emergencyPhone}</span>}
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="emergencyEmail">Email Address</label>
                    <input
                      type="email"
                      id="emergencyEmail"
                      name="emergencyEmail"
                      value={formData.emergencyEmail}
                      onChange={handleChange}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="emergencyAddress">Address</label>
                    <textarea
                      id="emergencyAddress"
                      name="emergencyAddress"
                      value={formData.emergencyAddress}
                      onChange={handleChange}
                      rows="3"
                    />
                  </div>

                  <div className={styles.formActions}>
                    <button type="button" onClick={handleBack} className={styles.backBtn}>
                      Back
                    </button>
                    <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                      {isSubmitting ? 'Processing...' : 'Complete Registration'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </main>
      </div>
    </>
  );
}