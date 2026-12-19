import React, { useContext, useState, useEffect } from 'react';
import styles from './PortalLogin.module.css';
import { useNavigate, Link } from "react-router-dom";
import ErrorDialogueBox from '../MUIDialogueBox/ErrorDialogueBox';
import { UserContext } from '../../Context/UserContext';
import { API_BASE_URL } from '../../config/api';

export default function DoctorLogin() {
    const navigate = useNavigate();
    const { signInUser } = useContext(UserContext);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    // Role mismatch alert state
    const [mismatchData, setMismatchData] = useState(null);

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
                // Precise role verification for Doctor Portal
                if (data.user.userType === "Doctor") {
                    signInUser(data.user, data.token);
                    navigate("/");
                } else if (data.user.userType === "Patient") {
                    setMismatchData({
                        type: 'Patient',
                        user: data.user,
                        token: data.token,
                        message: "Patient Account Detected: This portal is strictly restricted to Doctors & Medical Staff. If you are a patient seeking appointments or prescriptions, please sign in via the Patient Health Portal."
                    });
                } else if (data.user.userType === "Admin") {
                    setMismatchData({
                        type: 'Admin',
                        user: data.user,
                        token: data.token,
                        message: "Administrator Account Detected: Please use the Hospital Administration Portal to access management tools."
                    });
                } else {
                    signInUser(data.user, data.token);
                    navigate("/");
                }
            } else {
                setErrorList(data.errors || ["Invalid email or password. Please verify your doctor credentials."]);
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
        <div className={`${styles.loginWrapper} ${styles.themeDoctorWrapper}`}>
            <div className={styles.loginContainer}>
                {/* Top Navigation Bar with Quick Portal Tabs */}
                <div className={styles.topBarNav}>
                    <Link to="/home" className={styles.backHomeBtn} title="Return to Hospital Homepage">
                        <i className="fa-solid fa-arrow-left"></i>
                        <span>Hospital Home</span>
                    </Link>

                    <div className={styles.portalTabs}>
                        <Link to="/login/patient" className={styles.portalTabLink}>
                            <i className="fa-solid fa-hospital-user"></i>
                            <span>Patient</span>
                        </Link>
                        <Link to="/login/doctor" className={`${styles.portalTabLink} ${styles.portalTabActiveDoctor}`}>
                            <i className="fa-solid fa-user-doctor"></i>
                            <span>Doctor</span>
                        </Link>
                        <Link to="/login/admin" className={styles.portalTabLink}>
                            <i className="fa-solid fa-building-shield"></i>
                            <span>Admin</span>
                        </Link>
                    </div>
                </div>

                {/* Doctor Login Card */}
                <div className={styles.loginCard}>
                    <div className={`${styles.logoSection} ${styles.logoDoctor}`}>
                        <div className={styles.portalCategoryPill}>
                            <i className="fa-solid fa-user-doctor"></i>
                            <span>Doctor & Medical Staff Portal</span>
                        </div>
                        <div className={styles.brandIcon}>
                            <i className="fa-solid fa-stethoscope"></i>
                        </div>
                        <h2>SPARSHA HOSPITALS</h2>
                        <p className={styles.tagline}>
                            Physician Sign In & Clinical Consultation Management
                        </p>
                    </div>

                    {/* Features Strip */}
                    <div className={styles.featuresBar}>
                        <div className={styles.featureTag}>
                            <i className={`fa-solid fa-clipboard-user ${styles.doctorIconColor}`}></i>
                            <span>OPD Patient Queue</span>
                        </div>
                        <div className={styles.featureTag}>
                            <i className={`fa-solid fa-notes-medical ${styles.doctorIconColor}`}></i>
                            <span>E-Prescriptions & Rx</span>
                        </div>
                        <div className={styles.featureTag}>
                            <i className={`fa-solid fa-lock ${styles.doctorIconColor}`}></i>
                            <span>Clinical Audit</span>
                        </div>
                    </div>

                    <div className={styles.formContainer}>
                        <div className={styles.headerText}>
                            <h3>Physician & Staff Sign In</h3>
                            <p>Enter your verified clinical credentials to access your OPD dashboard</p>
                        </div>

                        {/* Accurate Role-Mismatch Prompt */}
                        {mismatchData && (
                            <div className={`${styles.mismatchAlert} ${styles.mismatchAlertDoctor}`}>
                                <div className={styles.mismatchHeader}>
                                    <i className="fa-solid fa-triangle-exclamation"></i>
                                    <span>{mismatchData.message}</span>
                                </div>
                                <div className="d-flex gap-2 flex-wrap mt-1">
                                    {mismatchData.type === 'Patient' ? (
                                        <button
                                            type="button"
                                            onClick={() => navigate('/login/patient')}
                                            className={`${styles.mismatchActionBtn} ${styles.mismatchBtnPatient}`}
                                        >
                                            <i className="fa-solid fa-hospital-user"></i>
                                            <span>Switch to Patient Portal</span>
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
                                <label className={styles.fieldLabel} htmlFor="doctor-email">
                                    Doctor / Staff Email Address
                                </label>
                                <div className={styles.inputWrapper}>
                                    <span className={styles.inputIcon}>
                                        <i className="fa-solid fa-user-md"></i>
                                    </span>
                                    <input
                                        type="email"
                                        id="doctor-email"
                                        placeholder="doctor@sparshahospitals.com"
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
                                    <label className={styles.fieldLabel} htmlFor="doctor-password" style={{ marginBottom: 0 }}>
                                        Staff Password
                                    </label>
                                </div>
                                <div className={styles.inputWrapper}>
                                    <span className={styles.inputIcon}>
                                        <i className="fa-solid fa-key"></i>
                                    </span>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="doctor-password"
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
                                className={`${styles.submitButton} ${styles.btnDoctor}`}
                                disabled={loading}
                            >
                                {loading ? (
                                    <span><i className="fa-solid fa-circle-notch fa-spin me-2"></i> Verifying Staff Credentials...</span>
                                ) : (
                                    <span><i className="fa-solid fa-stethoscope me-2"></i> Sign In to Clinical Portal</span>
                                )}
                            </button>

                            <div className={styles.securityNotice}>
                                <i className="fa-solid fa-user-shield"></i>
                                <span>Restricted Access: Authorized clinical medical staff only. All sessions are logged and monitored under NABH compliance standards.</span>
                            </div>

                            <div className={styles.footerArea}>
                                <div className={styles.portalSwitchDivider}>
                                    <span>Other Hospital Portals</span>
                                </div>

                                <div className={styles.portalSwitchGrid}>
                                    <Link to="/login/patient" className={styles.portalSwitchBtn}>
                                        <i className="fa-solid fa-hospital-user text-teal-600"></i>
                                        <span>Patient Portal</span>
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
                ErrorTitle="Doctor Login Error"
                ErrorList={errorList}
            />
        </div>
    );
}
