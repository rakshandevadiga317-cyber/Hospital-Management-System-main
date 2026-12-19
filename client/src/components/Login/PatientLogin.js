import React, { useContext, useState, useEffect } from 'react';
import styles from './PortalLogin.module.css';
import { useNavigate, NavLink, Link } from "react-router-dom";
import ErrorDialogueBox from '../MUIDialogueBox/ErrorDialogueBox';
import { UserContext } from '../../Context/UserContext';
import { API_BASE_URL } from '../../config/api';

export default function PatientLogin() {
    const navigate = useNavigate();
    const { signInUser } = useContext(UserContext);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    
    // Role mismatch alert state
    const [mismatchData, setMismatchData] = useState(null); // { type: 'Doctor' | 'Admin', user, token }
    
    const [errorDialogueBoxOpen, setErrorDialogueBoxOpen] = useState(false);
    const [errorList, setErrorList] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const stored = localStorage.getItem("currentUser");
        if (token && stored) {
            navigate("/");
        }
    }, [navigate]);

    const handleDialogueOpen = () => setErrorDialogueBoxOpen(true);
    const handleDialogueClose = () => {
        setErrorList([]);
        setErrorDialogueBoxOpen(false);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setMismatchData(null);

        try {
            const response = await fetch(`${API_BASE_URL}/login`, {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email.trim(), password })
            });

            const data = await response.json();
            if (data.message === "success") {
                // Precise role verification for Patient Portal
                if (data.user.userType === "Patient") {
                    signInUser(data.user, data.token);
                    navigate("/");
                } else if (data.user.userType === "Doctor") {
                    setMismatchData({
                        type: 'Doctor',
                        user: data.user,
                        token: data.token,
                        message: "Doctor Account Detected: This portal is for patients only. To view your OPD consultations and write prescriptions, please sign in through the Doctor Portal."
                    });
                } else if (data.user.userType === "Admin") {
                    setMismatchData({
                        type: 'Admin',
                        user: data.user,
                        token: data.token,
                        message: "Administrator Account Detected: This portal is for patients only. Please use the Hospital Administration Portal."
                    });
                } else {
                    signInUser(data.user, data.token);
                    navigate("/");
                }
            } else {
                setErrorList(data.errors || ["Invalid email or password. Please verify your credentials."]);
                handleDialogueOpen();
            }
        } catch (err) {
            setErrorList(["Failed to connect to authentication server. Please ensure the backend is running."]);
            handleDialogueOpen();
        } finally {
            setLoading(false);
        }
    };

    const handleProceedWithMismatchRole = () => {
        if (!mismatchData) return;
        signInUser(mismatchData.user, mismatchData.token);
        navigate("/");
    };

    return (
        <div className={`${styles.loginWrapper} ${styles.themePatientWrapper}`}>
            <div className={styles.loginContainer}>
                {/* Top Navigation Bar with Quick Portal Tabs */}
                <div className={styles.topBarNav}>
                    <Link to="/home" className={styles.backHomeBtn} title="Return to Hospital Homepage">
                        <i className="fa-solid fa-arrow-left"></i>
                        <span>Hospital Home</span>
                    </Link>

                    <div className={styles.portalTabs}>
                        <Link to="/login/patient" className={`${styles.portalTabLink} ${styles.portalTabActivePatient}`}>
                            <i className="fa-solid fa-hospital-user"></i>
                            <span>Patient</span>
                        </Link>
                        <Link to="/login/doctor" className={styles.portalTabLink}>
                            <i className="fa-solid fa-user-doctor"></i>
                            <span>Doctor</span>
                        </Link>
                        <Link to="/login/admin" className={styles.portalTabLink}>
                            <i className="fa-solid fa-building-shield"></i>
                            <span>Admin</span>
                        </Link>
                    </div>
                </div>

                {/* Patient Login Card */}
                <div className={styles.loginCard}>
                    <div className={`${styles.logoSection} ${styles.logoPatient}`}>
                        <div className={styles.portalCategoryPill}>
                            <i className="fa-solid fa-heart-pulse"></i>
                            <span>Patient Health Portal</span>
                        </div>
                        <div className={styles.brandIcon}>
                            <i className="fa-solid fa-hospital-user"></i>
                        </div>
                        <h2>SPARSHA HOSPITALS</h2>
                        <p className={styles.tagline}>
                            Secure Patient Access & Healthcare Records
                        </p>
                    </div>

                    {/* Features Strip */}
                    <div className={styles.featuresBar}>
                        <div className={styles.featureTag}>
                            <i className={`fa-solid fa-calendar-check ${styles.patientIconColor}`}></i>
                            <span>24/7 Appointments</span>
                        </div>
                        <div className={styles.featureTag}>
                            <i className={`fa-solid fa-file-prescription ${styles.patientIconColor}`}></i>
                            <span>Digital Prescriptions</span>
                        </div>
                        <div className={styles.featureTag}>
                            <i className={`fa-solid fa-language ${styles.patientIconColor}`}></i>
                            <span>ಕನ್ನಡ • Eng • हिंदी</span>
                        </div>
                    </div>

                    <div className={styles.formContainer}>
                        <div className={styles.headerText}>
                            <h3>Patient Sign In</h3>
                            <p>Enter your patient credentials to access your health dashboard</p>
                        </div>

                        {/* Accurate Role-Mismatch Prompt */}
                        {mismatchData && (
                            <div className={`${styles.mismatchAlert} ${styles.mismatchAlertPatient}`}>
                                <div className={styles.mismatchHeader}>
                                    <i className="fa-solid fa-circle-exclamation"></i>
                                    <span>{mismatchData.message}</span>
                                </div>
                                <div className="d-flex gap-2 flex-wrap mt-1">
                                    {mismatchData.type === 'Doctor' ? (
                                        <button
                                            type="button"
                                            onClick={() => navigate('/login/doctor')}
                                            className={`${styles.mismatchActionBtn} ${styles.mismatchBtnDoctor}`}
                                        >
                                            <i className="fa-solid fa-user-doctor"></i>
                                            <span>Switch to Doctor Portal</span>
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() => navigate('/login/admin')}
                                            className={`${styles.mismatchActionBtn} ${styles.mismatchBtnAdmin}`}
                                        >
                                            <i className="fa-solid fa-building-shield"></i>
                                            <span>Switch to Admin Portal</span>
                                        </button>
                                    )}
                                    <button
                                        type="button"
                                        onClick={handleProceedWithMismatchRole}
                                        className="btn btn-sm btn-outline-secondary py-1 px-2.5"
                                        style={{ fontSize: '0.8rem', borderRadius: '8px' }}
                                    >
                                        Proceed Anyway
                                    </button>
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className={styles.inputFieldGroup}>
                                <label className={styles.fieldLabel} htmlFor="patient-email">
                                    Patient Email Address
                                </label>
                                <div className={styles.inputWrapper}>
                                    <span className={styles.inputIcon}>
                                        <i className="fa-regular fa-envelope"></i>
                                    </span>
                                    <input
                                        type="email"
                                        id="patient-email"
                                        placeholder="e.g. patient@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className={styles.customInput}
                                        autoComplete="email"
                                    />
                                </div>
                            </div>

                            <div className={styles.inputFieldGroup}>
                                <div className="d-flex justify-content-between align-items-center mb-1">
                                    <label className={styles.fieldLabel} htmlFor="patient-password" style={{ marginBottom: 0 }}>
                                        Password
                                    </label>
                                </div>
                                <div className={styles.inputWrapper}>
                                    <span className={styles.inputIcon}>
                                        <i className="fa-solid fa-lock"></i>
                                    </span>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="patient-password"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className={styles.customInput}
                                        autoComplete="current-password"
                                    />
                                    <button
                                        type="button"
                                        className={styles.passwordToggleBtn}
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className={`${styles.submitButton} ${styles.btnPatient}`}
                                disabled={loading}
                            >
                                {loading ? (
                                    <span><i className="fa-solid fa-circle-notch fa-spin me-2"></i> Authenticating...</span>
                                ) : (
                                    <span><i className="fa-solid fa-right-to-bracket me-2"></i> Sign In to Patient Portal</span>
                                )}
                            </button>

                            <div className={styles.securityNotice}>
                                <i className="fa-solid fa-shield-halved"></i>
                                <span>256-bit encrypted clinical records & confidential health data protection.</span>
                            </div>

                            <div className={styles.footerArea}>
                                <div className={styles.primaryFooterPrompt}>
                                    New to SPARSHA HOSPITALS?{" "}
                                    <NavLink to="/signup" className={styles.primaryFooterLink}>
                                        Register Patient Account
                                    </NavLink>
                                </div>

                                <div className={styles.portalSwitchDivider}>
                                    <span>Other Hospital Portals</span>
                                </div>

                                <div className={styles.portalSwitchGrid}>
                                    <Link to="/login/doctor" className={styles.portalSwitchBtn}>
                                        <i className="fa-solid fa-user-doctor text-primary"></i>
                                        <span>Doctor Portal</span>
                                    </Link>
                                    <Link to="/login/admin" className={styles.portalSwitchBtn}>
                                        <i className="fa-solid fa-building-shield text-warning"></i>
                                        <span>Admin Portal</span>
                                    </Link>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <ErrorDialogueBox
                open={errorDialogueBoxOpen}
                handleToClose={handleDialogueClose}
                ErrorTitle="Patient Login Error"
                ErrorList={errorList}
            />
        </div>
    );
}
