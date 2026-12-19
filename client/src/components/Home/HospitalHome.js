import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../Context/LanguageContext';
import LanguageSelector from '../Language/LanguageSelector';
import PatientLanguageAssistantModal from '../Language/PatientLanguageAssistantModal';
import styles from './HospitalHome.module.css';

export default function HospitalHome() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [assistantModalOpen, setAssistantModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Check if someone is already logged in
  const currentUser = (() => {
    try {
      return JSON.parse(localStorage.getItem('currentUser') || '{}');
    } catch {
      return {};
    }
  })();
  const isLoggedIn = Boolean(currentUser && currentUser.userType);

  const specialties = [
    {
      id: 'cardiology',
      icon: 'fa-solid fa-heart-pulse',
      title: language === 'kn' ? 'ಕಾರ್ಡಿಯಾಲಜಿ (ಹೃದಯ ರೋಗ ವಿಭಾಗ)' : language === 'hi' ? 'कार्डियोलॉजी (हृदय रोग)' : 'Cardiology & Heart Care',
      desc: language === 'kn' ? '24/7 ಕ್ಯಾತ್ ಲ್ಯಾಬ್, ಆಂಜಿಯೋಪ್ಲಾಸ್ಟಿ ಮತ್ತು ಸಮಗ್ರ ಹೃದಯ ಚಿಕಿತ್ಸೆ.' : language === 'hi' ? '24/7 कैथ लैब, एंजियोप्लास्टी और व्यापक हृदय देखभाल।' : '24/7 digital cath lab, primary angioplasty, and advanced cardiovascular surgeries with leading cardiologists.',
      badge: '24/7 Cath Lab'
    },
    {
      id: 'neurology',
      icon: 'fa-solid fa-brain',
      title: language === 'kn' ? 'ನ್ಯೂರಾಲಜಿ (ನರರೋಗ ವಿಭಾಗ)' : language === 'hi' ? 'न्यूरोलॉजी (मस्तिष्क एवं तंत्रिका)' : 'Neurology & Neurosurgery',
      desc: language === 'kn' ? 'ಪಾರ್ಶ್ವವಾಯು (Stroke) ನಿಗಾ ಘಟಕ ಮತ್ತು ಆಧುನಿಕ ಮೆದುಳು ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ.' : language === 'hi' ? 'स्ट्रोक केयर यूनिट और आधुनिक मस्तिष्क शल्य चिकित्सा।' : 'Dedicated hyper-acute stroke unit, endoscopic neurosurgery, and comprehensive neuro-intensive care.',
      badge: 'Stroke Center'
    },
    {
      id: 'orthopedics',
      icon: 'fa-solid fa-bone',
      title: language === 'kn' ? 'ಆರ್ಥೋಪೆಡಿಕ್ಸ್ (ಮೂಳೆ ಮತ್ತು ಕೀಲು)' : language === 'hi' ? 'ऑर्थोपेडिक्स (हड्डी एवं जोड़ रोग)' : 'Orthopedics & Joint Replacement',
      desc: language === 'kn' ? 'ರೋಬೋಟಿಕ್ ಮೊಣಕಾಲು ಮತ್ತು ಸೊಂಟದ ಕೀಲು ಬದಲಿ ಚಿಕಿತ್ಸೆ.' : language === 'hi' ? 'रोबोटिक घुटना और कूल्हा प्रत्यारोपण।' : 'Robotic knee and hip arthroplasty, sports medicine arthroscopy, and complex trauma reconstruction.',
      badge: 'Robotic Arthroplasty'
    },
    {
      id: 'pediatrics',
      icon: 'fa-solid fa-baby',
      title: language === 'kn' ? 'ಪೀಡಿಯಾಟ್ರಿಕ್ಸ್ (ಮಕ್ಕಳ ಚಿಕಿತ್ಸೆ)' : language === 'hi' ? 'बाल रोग (पीडियाट्रिक्स)' : 'Pediatrics & Neonatal Care (NICU)',
      desc: language === 'kn' ? 'ಲೆವೆಲ್ 3 NICU ನವಜಾತ ಶಿಶು ನಿಗಾ ಘಟಕ ಮತ್ತು ಮಕ್ಕಳ ತಜ್ಞ ವೈದ್ಯರು.' : language === 'hi' ? 'लेवल 3 एनआईसीयू और बाल रोग विशेषज्ञ।' : 'Level-III tertiary neonatal ICU, pediatric critical care unit (PICU), and routine developmental pediatric clinics.',
      badge: 'Level III NICU'
    },
    {
      id: 'medicine',
      icon: 'fa-solid fa-stethoscope',
      title: language === 'kn' ? 'ಜನರಲ್ ಮೆಡಿಸಿನ್ (ಸಾಮಾನ್ಯ ಔಷಧ)' : language === 'hi' ? 'जनरल मेडिसिन (सामान्य चिकित्सा)' : 'Internal & General Medicine',
      desc: language === 'kn' ? 'ಮಧುಮೇಹ, ರಕ್ತದೊತ್ತಡ, ಸೋಂಕುಗಳು ಮತ್ತು ಸಮಗ್ರ ತಪಾಸಣೆ.' : language === 'hi' ? 'मधुमेह, उच्च रक्तचाप, संक्रमण और समग्र स्वास्थ्य जांच।' : 'Expert management of chronic lifestyle diseases, diabetes mellitus, hypertension, and infectious diseases.',
      badge: 'Preventive OPD'
    },
    {
      id: 'emergency',
      icon: 'fa-solid fa-truck-medical',
      title: language === 'kn' ? 'ತುರ್ತು ಮತ್ತು ಟ್ರಾಮಾ ಆರೈಕೆ' : language === 'hi' ? 'आपातकालीन एवं ट्रॉमा केयर' : '24/7 Emergency & Critical Care',
      desc: language === 'kn' ? '108 ಆಂಬ್ಯುಲೆನ್ಸ್ ನೆರವು, ತಕ್ಷಣದ ವೆಂಟಿಲೇಟರ್ ಮತ್ತು ತುರ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ.' : language === 'hi' ? '108 एम्बुलेंस सहायता, तत्काल वेंटिलेटर और आपातकालीन देखभाल।' : 'State-of-the-art emergency resuscitation bays, round-the-clock intensivist coverage, and rapid trauma team.',
      badge: 'Zero Delay'
    }
  ];

  const facilities = [
    {
      icon: 'fa-solid fa-magnet',
      title: '3 Tesla MRI & 128-Slice CT',
      desc: language === 'kn' ? 'ಹೆಚ್ಚಿನ ನಿಖರತೆಯ ಸ್ಕ್ಯಾನಿಂಗ್ ಮತ್ತು ತ್ವರಿತ ಡಿಜಿಟಲ್ ವರದಿಗಳು.' : language === 'hi' ? 'उच्च परिशुद्धता स्कैनिंग और त्वरित डिजिटल रिपोर्ट।' : 'Ultra-fast sub-millimeter clinical imaging with low radiation dose protocols.'
    },
    {
      icon: 'fa-solid fa-lungs',
      title: 'Laminar Modular OTs',
      desc: language === 'kn' ? 'ಶೂನ್ಯ ಸೋಂಕು ತಂತ್ರಜ್ಞಾನವಿರುವ 8 ಆಧುನಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಕೊಠಡಿಗಳು.' : language === 'hi' ? 'शून्य संक्रमण तकनीक वाले 8 आधुनिक ऑपरेशन थिएटर।' : 'HEPA-filtered positive pressure laminar airflow operating suites designed for zero surgical site infection.'
    },
    {
      icon: 'fa-solid fa-flask-vial',
      title: 'NABL Certified Automated Lab',
      desc: language === 'kn' ? '24 ಗಂಟೆಗಳ ರಕ್ತ ಪರೀಕ್ಷೆ ಮತ್ತು ಬಯೋಕೆಮಿಸ್ಟ್ರಿ ಲ್ಯಾಬ್.' : language === 'hi' ? '24 घंटे रक्त परीक्षण और पैथोलॉजी प्रयोगशाला।' : 'Fully automated biochemistry, hematology, microbiology, and molecular pathology diagnostics.'
    },
    {
      icon: 'fa-solid fa-pills',
      title: '24/7 Hospital Pharmacy',
      desc: language === 'kn' ? 'ಅಧಿಕೃತ ಔಷಧಗಳು ಮತ್ತು ಒಳರೋಗಿ ಬೆಡ್‌ಸೈಡ್ ವಿತರಣೆ.' : language === 'hi' ? 'प्रामाणिक दवाएं और बेडसाइड वितरण सेवा।' : 'Comprehensive in-house pharmacy with 100% genuine cold-chain vaccines and round-the-clock availability.'
    },
    {
      icon: 'fa-solid fa-bed-pulse',
      title: 'Advanced Intensive Care (ICU)',
      desc: language === 'kn' ? '60+ ವೆಂಟಿಲೇಟರ್ ಹಾಸಿಗೆಗಳು ಮತ್ತು ತಜ್ಞ ವೈದ್ಯರ ನಿರಂತರ ನಿಗಾ.' : language === 'hi' ? '60+ वेंटिलेटर बेड और गहन चिकित्सा विशेषज्ञ।' : 'Multi-tier ICUs including Medical ICU, Surgical ICU, Neuro ICU, and Cardiac Care Units (CCU).'
    },
    {
      icon: 'fa-solid fa-van-shuttle',
      title: 'ALS Emergency Ambulance Fleet',
      desc: language === 'kn' ? 'ಜಿಪಿಎಸ್ ಸಜ್ಜಿತ ವೆಂಟಿಲೇಟರ್ ಆಂಬ್ಯುಲೆನ್ಸ್ ಮತ್ತು ತ್ವರಿತ ಸೇವೆ.' : language === 'hi' ? 'जीपीएस युक्त वेंटिलेटर एम्बुलेंस एवं त्वरित सेवा।' : 'Fleet of Advanced Life Support ambulances equipped with transport ventilators, AEDs, and trained paramedics.'
    }
  ];

  const doctors = [
    {
      name: 'Dr. Spoorthi Gowda',
      qualification: 'MBBS, MD, DM (Cardiology)',
      designation: language === 'kn' ? 'ಮುಖ್ಯ ಹೃದ್ರೋಗ ತಜ್ಞರು' : language === 'hi' ? 'मुख्य हृदय रोग विशेषज्ञ' : 'Chief Interventional Cardiologist',
      experience: '14+ Years Exp',
      department: 'Cardiology',
      imageInitials: 'SG'
    },
    {
      name: 'Dr. Rajesh Sharma',
      qualification: 'MBBS, MS, MCh (Neurosurgery)',
      designation: language === 'kn' ? 'ಹಿರಿಯ ನರಶಸ್ತ್ರಚಿಕಿತ್ಸಕರು' : language === 'hi' ? 'वरिष्ठ न्यूरोसर्जन' : 'Senior Consultant Neurosurgeon',
      experience: '18+ Years Exp',
      department: 'Neurosurgery',
      imageInitials: 'RS'
    },
    {
      name: 'Dr. Ananya Rao',
      qualification: 'MBBS, DCH, DNB (Pediatrics)',
      designation: language === 'kn' ? 'ಮಕ್ಕಳ ತಜ್ಞರು ಮತ್ತು NICU ಮುಖ್ಯಸ್ಥರು' : language === 'hi' ? 'वरिष्ठ बाल रोग विशेषज्ञ' : 'Lead Pediatrician & Neonatologist',
      experience: '11+ Years Exp',
      department: 'Pediatrics',
      imageInitials: 'AR'
    },
    {
      name: 'Dr. Vikram Dev',
      qualification: 'MBBS, MS (Orthopedics), FASM',
      designation: language === 'kn' ? 'ರೋಬೋಟಿಕ್ ಕೀಲು ಬದಲಿ ತಜ್ಞರು' : language === 'hi' ? 'रोबोटिक संयुक्त प्रत्यारोपण सर्जन' : 'Consultant Orthopedic & Joint Surgeon',
      experience: '15+ Years Exp',
      department: 'Orthopedics',
      imageInitials: 'VD'
    }
  ];

  const testimonials = [
    {
      name: 'Ramesh Kulkarni',
      location: 'Bengaluru',
      quote: language === 'kn' 
        ? 'ನನ್ನ ತಾಯಿಯವರ ಹೃದಯ ಚಿಕಿತ್ಸೆಗೆ ಗ್ರೀನ್ ಹಿಲ್ಸ್ ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ ನೀಡಿದ್ದೆವು. ವೈದ್ಯರು ಮತ್ತು ದಾದಿಯರು ಕನ್ನಡದಲ್ಲೇ ಮಾತನಾಡಿ ಚಿಕಿತ್ಸೆಯ ಬಗ್ಗೆ ವಿವರವಾಗಿ ತಿಳಿಸಿದರು. ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಔಷಧ ಚೀಟಿಗಳನ್ನು ಧ್ವನಿಯಲ್ಲಿ ಕೇಳುವ ಸೌಲಭ್ಯ ನಿಜಕ್ಕೂ ಅದ್ಭುತ!'
        : language === 'hi'
        ? 'ग्रीन हिल्स अस्पताल में मेरे परिवार का अनुभव बहुत ही संतोषजनक रहा। डॉक्टरों की टीम ने हमें बहुत अच्छी तरह समझाया और ऑनलाइन पोर्टल पर दवाइयों की जानकारी आसानी से मिल गई।'
        : 'The level of clinical competence and compassionate nursing here is outstanding. Having the patient portal with audio guidance in Kannada made taking medications simple and reassuring for my elderly parents.',
      rating: 5,
      role: 'Cardiac Care Patient'
    },
    {
      name: 'Sunita Sharma',
      location: 'Mysuru',
      quote: language === 'kn'
        ? 'ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕಿಂಗ್ ಮಾಡುವುದು ಮತ್ತು ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸುವುದು ತುಂಬಾ ಸುಲಭವಾಗಿದೆ. ತುರ್ತು ವಿಭಾಗದಲ್ಲಿ ಯಾವುದೇ ತಡವಿಲ್ಲದೆ ತಕ್ಷಣದ ಚಿಕಿತ್ಸೆ ದೊರೆಯಿತು.'
        : language === 'hi'
        ? 'अपॉइंटमेंट बुकिंग बहुत त्वरित है। अस्पताल का माहौल बहुत साफ-सुथरा और पेशेवर है। डॉक्टरों ने बहुत ध्यान से परामर्श दिया।'
        : 'Booking an appointment online was seamless. The doctors are punctual, and receiving electronic prescriptions directly on my phone saved hours of waiting in line.',
      rating: 5,
      role: 'Outpatient Consultation'
    }
  ];

  return (
    <div className={styles.homeWrapper}>
      {/* 1. Top Emergency & Language Bar */}
      <div className={styles.topBar}>
        <div className={styles.topBarContainer}>
          <div className={styles.topBarLeft}>
            <span className={styles.emergencyBadge}>
              <i className="fa-solid fa-phone-volume"></i> 24/7 EMERGENCY: 108
            </span>
            <span className="d-none d-md-inline" style={{ color: 'rgba(255,255,255,0.9)' }}>
              <i className="fa-solid fa-hospital me-1.5" style={{ color: '#99f6e4' }}></i>
              NABH & NABL Accredited Superspecialty Hospital
            </span>
          </div>
          <div className={styles.topBarRight}>
            <button
              type="button"
              onClick={() => setAssistantModalOpen(true)}
              className="btn btn-sm text-white px-2 py-0 border-0 fw-semibold d-inline-flex align-items-center gap-1"
              style={{ background: 'rgba(255,255,255,0.18)', borderRadius: '6px', fontSize: '0.8rem' }}
              title="Multilingual Healthcare & Dosage Assistant"
            >
              <i className="fa-solid fa-volume-high text-warning"></i>
              <span>{t('openAssistant')}</span>
            </button>
            <div style={{ transform: 'scale(0.92)' }}>
              <LanguageSelector variant="compact" />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Sticky Navigation */}
      <header className={styles.mainNav}>
        <div className={styles.navContainer}>
          <div 
            className={styles.brandLogo} 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className={styles.logoIconBox}>
              <i className="fa-solid fa-hospital"></i>
            </div>
            <div className={styles.brandText}>
              <span className={styles.brandTitle}>{t('hospitalName')}</span>
              <span className={styles.brandSubtitle}>Healthcare & Clinical Excellence</span>
            </div>
          </div>

          <nav>
            <ul className={styles.navMenu}>
              <li><a href="#about" className={styles.navLink}>{t('homeNavAbout')}</a></li>
              <li><a href="#portals" className={styles.navLink}>{t('homeNavPortals')}</a></li>
              <li><a href="#specialties" className={styles.navLink}>{t('homeNavSpecialties')}</a></li>
              <li><a href="#facilities" className={styles.navLink}>{t('homeNavFacilities')}</a></li>
              <li><a href="#doctors" className={styles.navLink}>{t('homeNavDoctors')}</a></li>
              <li><a href="#contact" className={styles.navLink}>{t('homeNavContact')}</a></li>
            </ul>
          </nav>

          <div className={styles.navActions}>
            <div className={styles.desktopNavActions}>
              {isLoggedIn ? (
                <Link to="/" className={styles.btnPatientPortal}>
                  <i className="fa-solid fa-gauge-high"></i>
                  <span>My Dashboard ({currentUser.userType})</span>
                </Link>
              ) : (
                <>
                  <Link to="/login/patient" className={styles.btnPatientPortal} title="Access Patient Health Portal">
                    <i className="fa-solid fa-user-injured"></i>
                    <span>{t('patientLogin')}</span>
                  </Link>
                  <Link to="/login/doctor" className={styles.btnDoctorPortal} title="Doctor and Medical Staff Portal">
                    <i className="fa-solid fa-user-doctor"></i>
                    <span>{t('doctorStaffLogin')}</span>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              className={styles.mobileToggleBtn}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        {mobileMenuOpen && (
          <div className={styles.mobileDrawer}>
            <ul className={styles.mobileNavLinks}>
              <li><a href="#about" onClick={() => setMobileMenuOpen(false)}>{t('homeNavAbout')}</a></li>
              <li><a href="#portals" onClick={() => setMobileMenuOpen(false)}>{t('homeNavPortals')}</a></li>
              <li><a href="#specialties" onClick={() => setMobileMenuOpen(false)}>{t('homeNavSpecialties')}</a></li>
              <li><a href="#facilities" onClick={() => setMobileMenuOpen(false)}>{t('homeNavFacilities')}</a></li>
              <li><a href="#doctors" onClick={() => setMobileMenuOpen(false)}>{t('homeNavDoctors')}</a></li>
              <li><a href="#contact" onClick={() => setMobileMenuOpen(false)}>{t('homeNavContact')}</a></li>
            </ul>

            <div className={styles.mobileDrawerActions}>
              {isLoggedIn ? (
                <Link to="/" className={styles.mobilePortalBtn} onClick={() => setMobileMenuOpen(false)}>
                  <i className="fa-solid fa-gauge-high"></i>
                  <span>My Dashboard ({currentUser.userType})</span>
                </Link>
              ) : (
                <>
                  <Link to="/login/patient" className={`${styles.mobilePortalBtn} ${styles.mobilePortalBtnPatient}`} onClick={() => setMobileMenuOpen(false)}>
                    <i className="fa-solid fa-user-injured"></i>
                    <span>{t('patientLogin')}</span>
                  </Link>
                  <Link to="/login/doctor" className={`${styles.mobilePortalBtn} ${styles.mobilePortalBtnDoctor}`} onClick={() => setMobileMenuOpen(false)}>
                    <i className="fa-solid fa-user-doctor"></i>
                    <span>{t('doctorStaffLogin')}</span>
                  </Link>
                  <Link to="/login/admin" className={`${styles.mobilePortalBtn} ${styles.mobilePortalBtnAdmin}`} onClick={() => setMobileMenuOpen(false)}>
                    <i className="fa-solid fa-building-shield"></i>
                    <span>{t('adminLogin')}</span>
                  </Link>
                </>
              )}
            </div>

            <div className={styles.mobileDrawerFooter}>
              <LanguageSelector variant="compact" />
            </div>
          </div>
        )}
      </header>

      {/* 3. Hero Section */}
      <section className={styles.heroSection} id="about">
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>
              <span className="spinner-grow spinner-grow-sm text-emerald-500" role="status" style={{ width: '8px', height: '8px' }}></span>
              <span>{t('heroBadgeText')}</span>
            </div>

            <h1 className={styles.heroHeading}>
              {t('heroTitlePart1')}{' '}
              <span className={styles.headingGradient}>{t('heroTitleHighlight')}</span>
            </h1>

            <p className={styles.heroDesc}>
              {t('heroDescText')}
            </p>

            <div className={styles.heroCtaGroup}>
              {isLoggedIn ? (
                <Link to="/appointments" className={styles.btnPrimaryCta}>
                  <i className="fa-regular fa-calendar-check"></i>
                  <span>{t('bookAppointmentBtn')}</span>
                </Link>
              ) : (
                <Link to="/login/patient" className={styles.btnPrimaryCta}>
                  <i className="fa-regular fa-calendar-check"></i>
                  <span>{t('bookAppointmentBtn')}</span>
                </Link>
              )}
              
              <a href="#portals" className={styles.btnSecondaryCta}>
                <i className="fa-solid fa-shield-halved text-emerald-600"></i>
                <span>{t('explorePortalsBtn')}</span>
              </a>
            </div>

            {/* Live Stats */}
            <div className={styles.heroStats}>
              <div className={styles.statItem}>
                <span className={styles.statNum}>{t('statPatients')}</span>
                <span className={styles.statLabel}>{t('statPatientsLabel')}</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNum}>{t('statDoctors')}</span>
                <span className={styles.statLabel}>{t('statDoctorsLabel')}</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNum}>{t('statBeds')}</span>
                <span className={styles.statLabel}>{t('statBedsLabel')}</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNum}>{t('statEmergency')}</span>
                <span className={styles.statLabel}>{t('statEmergencyLabel')}</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Right Graphic */}
          <div className={styles.heroVisual}>
            <div className={styles.visualCardMain}>
              {/* Floating Top Card */}
              <div className={styles.floatingCard1}>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#fee2e2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>
                  <i className="fa-solid fa-heartbeat"></i>
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0f172a' }}>Rapid Emergency</div>
                  <div style={{ fontSize: '0.72rem', color: '#16a34a', fontWeight: 600 }}>● Avg. response &lt; 8 mins</div>
                </div>
              </div>

              {/* Central Clinical Summary Box */}
              <div className="p-2">
                <div className="d-flex align-items-center justify-content-between mb-3 pb-3 border-bottom">
                  <div className="d-flex align-items-center gap-2.5">
                    <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#ccfbf1', color: '#0d9488', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
                      <i className="fa-solid fa-stethoscope"></i>
                    </div>
                    <div>
                      <h6 className="mb-0 fw-bold text-dark">Live OPD Consultations</h6>
                      <small className="text-muted">SPARSHA HOSPITALS Medical Center</small>
                    </div>
                  </div>
                  <span className="badge bg-success bg-opacity-10 text-success fw-bold px-2.5 py-1.5" style={{ borderRadius: '6px' }}>
                    Active
                  </span>
                </div>

                <div className="bg-light p-3 rounded-4 mb-3 border">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="text-muted small fw-semibold">Consultant on Duty</span>
                    <span className="badge bg-primary bg-opacity-10 text-primary small">Available</span>
                  </div>
                  <div className="fw-bold text-dark">Dr. Spoorthi Gowda (Cardiology)</div>
                  <div className="small text-secondary mt-1">
                    <i className="fa-regular fa-clock me-1 text-teal-600"></i> Slots open today: 04:00 PM - 07:30 PM
                  </div>
                </div>

                <div className="d-flex gap-2">
                  <div className="flex-fill bg-emerald-50 p-2.5 rounded-3 text-center border border-emerald-100" style={{ background: '#f0fdf4' }}>
                    <div className="small fw-bold text-success">3T MRI Lab</div>
                    <div className="small text-muted" style={{ fontSize: '0.725rem' }}>Operational 24/7</div>
                  </div>
                  <div className="flex-fill bg-teal-50 p-2.5 rounded-3 text-center border border-teal-100" style={{ background: '#f0fdfa' }}>
                    <div className="small fw-bold" style={{ color: '#0d9488' }}>Cath Lab</div>
                    <div className="small text-muted" style={{ fontSize: '0.725rem' }}>Emergency Ready</div>
                  </div>
                </div>
              </div>

              {/* Floating Bottom Card */}
              <div className={styles.floatingCard2}>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>
                  <i className="fa-solid fa-language"></i>
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0f172a' }}>3 Languages Enabled</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>ಕನ್ನಡ • English • हिन्दी</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dedicated Hospital Portals Section ("Access Hub") */}
      <section className={styles.portalsSection} id="portals">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>{t('accessHubTag')}</span>
          <h2 className={styles.sectionTitle}>{t('accessHubTitle')}</h2>
          <p className={styles.sectionDesc}>{t('accessHubSubtitle')}</p>
        </div>

        <div className={styles.portalsGrid}>
          {/* Card 1: Patient Portal */}
          <div className={`${styles.portalCard} ${styles.portalCardPatient}`}>
            <div>
              <div className={`${styles.portalIcon} ${styles.portalIconPatient}`}>
                <i className="fa-solid fa-hospital-user"></i>
              </div>
              <h3 className={styles.portalTitle}>{t('portalPatientTitle')}</h3>
              <p className={styles.portalDesc}>{t('portalPatientDesc')}</p>
              
              <ul className={styles.portalFeatureList}>
                <li className={styles.portalFeatureItem}>
                  <i className="fa-solid fa-circle-check text-success"></i>
                  <span>24/7 Online Specialist Appointment Booking</span>
                </li>
                <li className={styles.portalFeatureItem}>
                  <i className="fa-solid fa-circle-check text-success"></i>
                  <span>Digital Prescriptions & Invoices</span>
                </li>
                <li className={styles.portalFeatureItem}>
                  <i className="fa-solid fa-circle-check text-success"></i>
                  <span>Voice Audio Assistance (ಕನ್ನಡ, हिन्दी, English)</span>
                </li>
                <li className={styles.portalFeatureItem}>
                  <i className="fa-solid fa-circle-check text-success"></i>
                  <span>Doctor Remarks & Medication Timings</span>
                </li>
              </ul>
            </div>

            <div className={styles.portalBtnGroup}>
              <Link to="/login/patient" className={`${styles.portalBtnPrimary} ${styles.btnPatientColor}`}>
                <i className="fa-solid fa-right-to-bracket"></i>
                <span>{t('portalLoginBtn')} (Patient)</span>
              </Link>
              <Link to="/signup" className={styles.portalBtnSecondary}>
                <i className="fa-solid fa-user-plus me-1"></i>
                <span>{t('portalRegisterBtn')}</span>
              </Link>
            </div>
          </div>

          {/* Card 2: Doctor & Medical Staff Portal */}
          <div className={`${styles.portalCard} ${styles.portalCardDoctor}`}>
            <div>
              <div className={`${styles.portalIcon} ${styles.portalIconDoctor}`}>
                <i className="fa-solid fa-user-doctor"></i>
              </div>
              <h3 className={styles.portalTitle}>{t('portalDoctorTitle')}</h3>
              <p className={styles.portalDesc}>{t('portalDoctorDesc')}</p>

              <ul className={styles.portalFeatureList}>
                <li className={styles.portalFeatureItem}>
                  <i className="fa-solid fa-circle-check text-primary"></i>
                  <span>Daily OPD Consultation Schedule & Queue</span>
                </li>
                <li className={styles.portalFeatureItem}>
                  <i className="fa-solid fa-circle-check text-primary"></i>
                  <span>Electronic Prescription & Dosage Generation</span>
                </li>
                <li className={styles.portalFeatureItem}>
                  <i className="fa-solid fa-circle-check text-primary"></i>
                  <span>Comprehensive Patient Medical History</span>
                </li>
                <li className={styles.portalFeatureItem}>
                  <i className="fa-solid fa-circle-check text-primary"></i>
                  <span>Clinical Diagnostics & Pharmacy Integration</span>
                </li>
              </ul>
            </div>

            <div className={styles.portalBtnGroup}>
              <Link to="/login/doctor" className={`${styles.portalBtnPrimary} ${styles.btnDoctorColor}`}>
                <i className="fa-solid fa-stethoscope"></i>
                <span>{t('portalLoginBtn')} (Doctor & Staff)</span>
              </Link>
              <button 
                type="button" 
                onClick={() => navigate('/login/doctor')} 
                className={styles.portalBtnSecondary}
              >
                <i className="fa-solid fa-key me-1"></i> Staff Credential Sign In
              </button>
            </div>
          </div>

          {/* Card 3: Administration Portal */}
          <div className={`${styles.portalCard} ${styles.portalCardAdmin}`}>
            <div>
              <div className={`${styles.portalIcon} ${styles.portalIconAdmin}`}>
                <i className="fa-solid fa-building-shield"></i>
              </div>
              <h3 className={styles.portalTitle}>{t('portalAdminTitle')}</h3>
              <p className={styles.portalDesc}>{t('portalAdminDesc')}</p>

              <ul className={styles.portalFeatureList}>
                <li className={styles.portalFeatureItem}>
                  <i className="fa-solid fa-circle-check text-warning"></i>
                  <span>Doctor Rosters & Specialty Department Setup</span>
                </li>
                <li className={styles.portalFeatureItem}>
                  <i className="fa-solid fa-circle-check text-warning"></i>
                  <span>Patient Admissions, Discharges & Ward Audits</span>
                </li>
                <li className={styles.portalFeatureItem}>
                  <i className="fa-solid fa-circle-check text-warning"></i>
                  <span>Billing Audits, Revenue & Analytics Reports</span>
                </li>
                <li className={styles.portalFeatureItem}>
                  <i className="fa-solid fa-circle-check text-warning"></i>
                  <span>Role-Based Access & Hospital Data Security</span>
                </li>
              </ul>
            </div>

            <div className={styles.portalBtnGroup}>
              <Link to="/login/admin" className={`${styles.portalBtnPrimary} ${styles.btnAdminColor}`}>
                <i className="fa-solid fa-lock"></i>
                <span>{t('portalLoginBtn')} (Administrator)</span>
              </Link>
              <button 
                type="button" 
                onClick={() => navigate('/login/admin')} 
                className={styles.portalBtnSecondary}
              >
                <i className="fa-solid fa-shield-halved me-1"></i> Management Console
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Clinical Specialties Section */}
      <section className={styles.specialtiesSection} id="specialties">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>{t('specialtiesTag')}</span>
          <h2 className={styles.sectionTitle}>{t('specialtiesTitle')}</h2>
          <p className={styles.sectionDesc}>{t('specialtiesSubtitle')}</p>
        </div>

        <div className={styles.specialtiesGrid}>
          {specialties.map((spec) => (
            <div key={spec.id} className={styles.specCard}>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div className={styles.specIconBox}>
                  <i className={spec.icon}></i>
                </div>
                <span className="badge bg-teal-50 text-emerald-700 border border-emerald-200 fw-bold px-2 py-1" style={{ fontSize: '0.75rem', background: '#ecfdf5', color: '#047857' }}>
                  {spec.badge}
                </span>
              </div>
              <h4 className={styles.specTitle}>{spec.title}</h4>
              <p className={styles.specDesc}>{spec.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Advanced Facilities & Medical Technology */}
      <section className={styles.facilitiesSection} id="facilities">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>{t('facilitiesTag')}</span>
          <h2 className={styles.sectionTitle}>{t('facilitiesTitle')}</h2>
          <p className={styles.sectionDesc}>{t('facilitiesSubtitle')}</p>
        </div>

        <div className={styles.facilityGrid}>
          {facilities.map((fac, idx) => (
            <div key={idx} className={styles.facilityCard}>
              <div className={styles.facilityIcon}>
                <i className={fac.icon}></i>
              </div>
              <div>
                <h5 className="fw-bold mb-1 text-dark" style={{ fontSize: '1.05rem' }}>{fac.title}</h5>
                <p className="mb-0 text-secondary" style={{ fontSize: '0.885rem', lineHeight: '1.55' }}>{fac.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Specialist Doctors Showcase */}
      <section className={styles.specialtiesSection} id="doctors" style={{ backgroundColor: '#ffffff' }}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>Medical Experts</span>
          <h2 className={styles.sectionTitle}>Meet Our Senior Medical Consultants</h2>
          <p className={styles.sectionDesc}>Board-certified specialists bringing decades of clinical excellence, research, and compassionate patient care.</p>
        </div>

        <div className={styles.specialtiesGrid}>
          {doctors.map((doc, idx) => (
            <div key={idx} className={styles.specCard} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #0d9488 0%, #059669 100%)',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 10px rgba(13,148,136,0.3)'
                  }}>
                    {doc.imageInitials}
                  </div>
                  <div>
                    <h5 className="fw-bold mb-0 text-dark">{doc.name}</h5>
                    <div className="text-muted small">{doc.qualification}</div>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="fw-semibold text-emerald-700 small" style={{ color: '#0d9488' }}>{doc.designation}</div>
                  <div className="text-secondary small mt-0.5">Department of {doc.department}</div>
                </div>
              </div>

              <div className="pt-3 border-top d-flex justify-content-between align-items-center">
                <span className="badge bg-light text-secondary border">{doc.experience}</span>
                <Link 
                  to={isLoggedIn ? "/appointments" : "/login/patient"} 
                  className="btn btn-sm btn-outline-teal fw-semibold"
                  style={{ color: '#0d9488', borderColor: '#0d9488' }}
                >
                  Book Visit &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Patient Trust & Multilingual Experience */}
      <section className="py-5" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container py-4" style={{ maxWidth: '1280px' }}>
          <div className="row align-items-center mb-5">
            <div className="col-lg-6">
              <span className={styles.sectionTag}>Patient Experience</span>
              <h2 className={styles.sectionTitle} style={{ textAlign: 'left', marginBottom: '12px' }}>
                Trusted by 50,000+ Families Across Karnataka & South India
              </h2>
              <p className="text-secondary mb-0">
                Hear from patients who experienced our multilingual consultations, transparent digital billing, and expert surgical outcomes.
              </p>
            </div>
            <div className="col-lg-6 text-lg-end mt-4 mt-lg-0">
              <button
                type="button"
                onClick={() => setAssistantModalOpen(true)}
                className="btn btn-emerald px-4 py-2.5 rounded-3 fw-bold text-white shadow-sm"
                style={{ background: 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)' }}
              >
                <i className="fa-solid fa-ear-listen me-2"></i>
                Try Multilingual Voice Assistant
              </button>
            </div>
          </div>

          <div className="row g-4">
            {testimonials.map((test, idx) => (
              <div key={idx} className="col-md-6">
                <div className="bg-white p-4 rounded-4 shadow-sm border h-100 d-flex flex-direction-column justify-content-between">
                  <div>
                    <div className="d-flex text-warning mb-3">
                      {[...Array(test.rating)].map((_, i) => (
                        <i key={i} className="fa-solid fa-star me-1"></i>
                      ))}
                    </div>
                    <p className="text-dark fst-italic mb-4" style={{ lineHeight: '1.7', fontSize: '0.95rem' }}>
                      "{test.quote}"
                    </p>
                  </div>
                  <div className="d-flex align-items-center gap-3 pt-3 border-top">
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#ccfbf1', color: '#0d9488', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                      <i className="fa-solid fa-user-check"></i>
                    </div>
                    <div>
                      <div className="fw-bold text-dark">{test.name}</div>
                      <div className="small text-muted">{test.role} • {test.location}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Emergency Hotline Banner */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#ffffff' }} id="contact">
        <div className="container" style={{ maxWidth: '1280px' }}>
          <div className="row align-items-center g-4">
            <div className="col-lg-8">
              <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-danger text-white small fw-bold mb-3">
                <i className="fa-solid fa-triangle-exclamation"></i>
                <span>24/7 TRAUMA & CRITICAL CARE AMBULANCE</span>
              </div>
              <h2 className="fw-bold text-white mb-2" style={{ fontSize: '2.2rem' }}>
                Need Immediate Emergency Medical Support?
              </h2>
              <p className="text-slate-300 mb-0" style={{ color: '#cbd5e1', fontSize: '1.05rem' }}>
                Our rapid emergency dispatch team and Advanced Life Support ambulances are stationed across city zones. Average arrival under 10 minutes.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <a
                href="tel:108"
                className="btn btn-danger btn-lg px-4 py-3 rounded-4 fw-bold shadow-lg d-inline-flex align-items-center gap-2"
                style={{ fontSize: '1.15rem' }}
              >
                <i className="fa-solid fa-phone-volume"></i>
                <span>CALL 108 / +91 80 2345 6789</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Comprehensive Footer */}
      <footer className={styles.siteFooter}>
        <div className={styles.footerContainer}>
          <div>
            <div className="d-flex align-items-center gap-2 mb-3">
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#0d9488', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>
                <i className="fa-solid fa-hospital"></i>
              </div>
              <h5 className="fw-bold text-white mb-0">{t('hospitalName')}</h5>
            </div>
            <p className="small text-muted mb-3" style={{ lineHeight: '1.65' }}>
              SPARSHA HOSPITALS is a premier multispecialty clinical healthcare institution committed to clinical excellence, zero medical compromise, and patient-centric care across Karnataka and South India.
            </p>
            <div className="small text-muted">
              <div><i className="fa-solid fa-location-dot me-2 text-teal-500" style={{ color: '#14b8a6' }}></i> 45 Healthcare Boulevard, Rajajinagar, Bengaluru 560010</div>
              <div className="mt-1"><i className="fa-solid fa-envelope me-2 text-teal-500" style={{ color: '#14b8a6' }}></i> care@sparshahospitals.com</div>
              <div className="mt-1"><i className="fa-solid fa-phone me-2 text-teal-500" style={{ color: '#14b8a6' }}></i> +91 80 2345 6700 (General Enquiries)</div>
            </div>
          </div>

          <div>
            <h6 className={styles.footerColTitle}>Hospital Portals</h6>
            <ul className={styles.footerLinks}>
              <li><Link to="/login/patient">{t('portalPatientTitle')}</Link></li>
              <li><Link to="/login/doctor">{t('portalDoctorTitle')}</Link></li>
              <li><Link to="/login/admin">{t('portalAdminTitle')}</Link></li>
              <li><Link to="/signup">New Patient Registration</Link></li>
              <li><a href="#about">Hospital Clinical Overview</a></li>
            </ul>
          </div>

          <div>
            <h6 className={styles.footerColTitle}>Clinical Specialties</h6>
            <ul className={styles.footerLinks}>
              <li><a href="#specialties">Interventional Cardiology</a></li>
              <li><a href="#specialties">Neurology & Stroke Care</a></li>
              <li><a href="#specialties">Robotic Orthopedics</a></li>
              <li><a href="#specialties">Pediatrics & Level-III NICU</a></li>
              <li><a href="#specialties">General & Internal Medicine</a></li>
              <li><a href="#specialties">24/7 Trauma Emergency</a></li>
            </ul>
          </div>

          <div>
            <h6 className={styles.footerColTitle}>Multilingual Accessibility</h6>
            <p className="small text-muted mb-3">
              We provide complete clinical translation, prescription voice readouts, and medical dosage guides in your preferred language.
            </p>
            <div className="mb-3">
              <LanguageSelector variant="compact" />
            </div>
            <button
              type="button"
              onClick={() => setAssistantModalOpen(true)}
              className="btn btn-outline-light btn-sm rounded-pill px-3 py-1.5 fw-semibold"
            >
              <i className="fa-solid fa-ear-listen me-1.5 text-warning"></i>
              Open Language Assistant
            </button>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <div>
            &copy; {new Date().getFullYear()} {t('hospitalName')}. All rights reserved. NABH & NABL Accredited.
          </div>
          <div className="d-flex gap-3">
            <a href="#privacy" className="text-muted text-decoration-none small">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="text-muted text-decoration-none small">Patient Rights & Responsibilities</a>
            <span>•</span>
            <a href="#emergency" className="text-muted text-decoration-none small">Emergency Guidelines</a>
          </div>
        </div>
      </footer>

      {/* Language & Health Assistant Modal */}
      <PatientLanguageAssistantModal
        open={assistantModalOpen}
        onClose={() => setAssistantModalOpen(false)}
      />
    </div>
  );
}
