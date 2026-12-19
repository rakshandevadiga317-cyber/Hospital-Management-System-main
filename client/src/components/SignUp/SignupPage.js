import React, { useEffect, useState } from 'react';
import styles from './SignUp.module.css';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import ErrorDialogueBox from '../MUIDialogueBox/ErrorDialogueBox';
import { API_BASE_URL } from '../../config/api';

function SignupPage() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [userType, setUserType] = useState('Patient');
  const [passwordMatchDisplay, setPasswordMatchDisplay] = useState('none');
  const [passwordValidationMessage, setPasswordValidationMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const [errorDialogueBoxOpen, setErrorDialogueBoxOpen] = useState(false);
  const [errorList, setErrorList] = useState([]);

  const handleDialogueOpen = () => {
    setErrorDialogueBoxOpen(true);
  };
  const handleDialogueClose = () => {
    setErrorList([]);
    setErrorDialogueBoxOpen(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      setErrorList(["Passwords do not match"]);
      handleDialogueOpen();
      return;
    }

    setLoading(true);
    let user = {
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
      userType
    };

    try {
      const response = await fetch(`${API_BASE_URL}/signUp`, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
      });
      const data = await response.json();

      if (data.message === "success") {
        navigate("/login/patient");
      } else {
        setErrorList(data.errors || ["Registration failed"]);
        handleDialogueOpen();
      }
    } catch (err) {
      setErrorList(["Unable to connect to server. Please try again."]);
      handleDialogueOpen();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (password.length > 0 && password.trim().length <= 6) {
      setPasswordValidationMessage('Password length must be greater than 6 characters');
    } else {
      setPasswordValidationMessage('');
    }
    if (confirmPassword.length > 0 && password !== confirmPassword) {
      setPasswordMatchDisplay('block');
    } else {
      setPasswordMatchDisplay('none');
    }
  }, [password, confirmPassword]);

  return (
    <div className={styles.signupWrapper}>
      <div className={styles.signupContainer}>
        {/* Top Responsive Navigation */}
        <div className={styles.topBarNav}>
          <Link to="/home" className={styles.backHomeBtn}>
            <i className="fa-solid fa-arrow-left"></i>
            <span>Hospital Home</span>
          </Link>
          <div className={styles.roleBadge}>
            <i className="fa-solid fa-user-plus"></i>
            <span>New Patient</span>
          </div>
        </div>

        <div className={styles.signupCard}>
          <div className={styles.logoSection}>
          <div className={styles.brandIcon}>
            <i className="fa fa-heartbeat"></i>
          </div>
          <h2>Join SPARSHA HOSPITALS</h2>
          <p className={styles.tagline}>Create your healthcare portal account</p>
        </div>

        <div className={styles.formContainer}>
          <form onSubmit={handleSubmit}>
            <div className="row g-3 mb-3">
              <div className="col-12 col-sm-6">
                <label className="form-label text-secondary fw-semibold small">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  className="form-control"
                  placeholder="John"
                  value={firstName}
                  required
                  onChange={(event) => setFirstName(event.target.value)}
                />
              </div>
              <div className="col-12 col-sm-6">
                <label className="form-label text-secondary fw-semibold small">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  className="form-control"
                  placeholder="Doe"
                  value={lastName}
                  required
                  onChange={(event) => setLastName(event.target.value)}
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold small">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="name@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label className="form-label text-secondary fw-semibold small">Registering As</label>
              <select
                id="userType"
                name="userType"
                value={userType}
                onChange={(event) => setUserType(event.target.value)}
                className="form-select"
                required
              >
                <option value="Patient">Patient</option>
                <option value="Doctor">Doctor</option>
              </select>
            </div>

            <div className="row g-3 mb-2">
              <div className="col-12 col-sm-6">
                <label className="form-label text-secondary fw-semibold small">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="form-control"
                  required
                  placeholder="••••••••"
                />
              </div>
              <div className="col-12 col-sm-6">
                <label className="form-label text-secondary fw-semibold small">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  className="form-control"
                  required
                  placeholder="••••••••"
                />
              </div>
            </div>

            {passwordValidationMessage && (
              <div className="text-danger small mb-2">{passwordValidationMessage}</div>
            )}
            <div className="text-danger small mb-3" style={{ display: passwordMatchDisplay }}>
              Passwords do not match
            </div>

            <div className="form-check mb-4">
              <input type="checkbox" className="form-check-input" id="terms-chkbox" required />
              <label className="form-check-label text-secondary small" htmlFor="terms-chkbox">
                I agree to the terms of service & privacy policy
              </label>
            </div>

            <button type="submit" className={styles.signupButton} disabled={loading}>
              {loading ? (
                <span><i className="fa fa-spinner fa-spin me-2"></i> Registering...</span>
              ) : (
                "Create Account"
              )}
            </button>

            <div className={styles.footerPrompt}>
              Already have an account?{" "}
              <NavLink to="/login/patient" className={styles.loginLink}>
                Sign In to Patient Portal
              </NavLink>
            </div>
          </form>
        </div>
      </div>
      </div>

      <ErrorDialogueBox
        open={errorDialogueBoxOpen}
        handleToClose={handleDialogueClose}
        ErrorTitle="Registration Error"
        ErrorList={errorList}
      />
    </div>
  );
}

export default SignupPage;
