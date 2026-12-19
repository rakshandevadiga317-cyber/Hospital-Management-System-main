import React, { useState, useEffect, useContext } from 'react';
import Box from '@mui/material/Box';
import { UserContext } from '../../Context/UserContext';
import { useLanguage } from '../../Context/LanguageContext';
import { NavLink } from 'react-router-dom';
import axios from "axios";
import moment from "moment";
import BookOnlineIcon from '@mui/icons-material/BookOnline';
import Button from '@mui/material/Button';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import StopIcon from '@mui/icons-material/Stop';
import TranslateIcon from '@mui/icons-material/Translate';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PlaceIcon from '@mui/icons-material/Place';
import MedicationIcon from '@mui/icons-material/Medication';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import LanguageSelector from '../Language/LanguageSelector';
import PatientLanguageAssistantModal from '../Language/PatientLanguageAssistantModal';
import { API_BASE_URL } from '../../config/api';
import styles from './Dashboard.module.css';

export default function PatientDashboard() {
  const { currentUser } = useContext(UserContext);
  const { t, language, speakText, stopSpeaking } = useLanguage();
  const [firstAppointmentInFuture, setFirstAppointmentInFuture] = useState(null);
  const [prescriptions, setPrescription] = useState([]);
  const [assistantModalOpen, setAssistantModalOpen] = useState(false);
  const [speakingSection, setSpeakingSection] = useState(null);

  const getAppMonth = (dateStr) => {
    if (!dateStr) return '';
    const dateObj = new Date(dateStr.slice(0, -1));
    return dateObj.toLocaleDateString(language === 'kn' ? 'kn-IN' : language === 'hi' ? 'hi-IN' : 'en-US', { month: 'short' });
  };

  const getAppDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr.slice(0, -1)).getDate();
  };

  const getAppYear = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr.slice(0, -1)).getFullYear();
  };

  const getBookedSlots = async () => {
    try {
      let response = await axios.post(
        `${API_BASE_URL}/appointments`,
        { isTimeSlotAvailable: false },
        {
          headers: {
            authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.message === "success") {
        let aptms = response.data.appointments || [];
        const now = new Date();
        const futureAppointments = aptms.filter((appointment) => {
          if (!appointment.appointmentDate) return false;
          const appointmentDate = new Date(appointment.appointmentDate.slice(0, -1));
          return appointmentDate >= new Date(now.toDateString());
        });

        if (futureAppointments.length > 0) {
          const sortedAppointments = futureAppointments.sort((a, b) => {
            const aDate = new Date(a.appointmentDate.slice(0, -1));
            const bDate = new Date(b.appointmentDate.slice(0, -1));
            return aDate - bDate;
          });
          setFirstAppointmentInFuture(sortedAppointments[0]);
        } else {
          setFirstAppointmentInFuture(null);
        }
      }
    } catch (err) {
      console.error("Error fetching patient appointments:", err);
    }
  };

  const getPrescription = async () => {
    try {
      let response = await axios.post(
        `${API_BASE_URL}/prescriptions`,
        {},
        {
          headers: {
            authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.message === "success") {
        let respPrescription = response.data.prescriptions || [];
        let newResp = respPrescription.sort((a, b) => {
          if (!a.appointmentId?.appointmentDate || !b.appointmentId?.appointmentDate) return 0;
          const timeA = new Date(
            `${moment(new Date(a.appointmentId.appointmentDate.slice(0, -1))).format('MM/DD/YYYY')} ${a.appointmentId.appointmentTime}`
          );
          const timeB = new Date(
            `${moment(new Date(b.appointmentId.appointmentDate.slice(0, -1))).format('MM/DD/YYYY')} ${b.appointmentId.appointmentTime}`
          );
          return timeB - timeA;
        });
        setPrescription(newResp);
      }
    } catch (err) {
      console.error("Error fetching prescriptions:", err);
    }
  };

  const handleAudioSpeak = (text, sectionId) => {
    if (speakingSection === sectionId) {
      stopSpeaking();
      setSpeakingSection(null);
    } else {
      setSpeakingSection(sectionId);
      speakText(text, language);
      setTimeout(() => {
        setSpeakingSection(null);
      }, 7000);
    }
  };

  useEffect(() => {
    getBookedSlots();
    getPrescription();
  }, []);

  return (
    <Box className={styles.dashboardBody}>
      {/* Top Welcome Hero Banner */}
      <div id={styles.welcomeBanner}>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-3">
          <div className={styles.welcomeTag}>
            <i className="fa-solid fa-notes-medical me-1.5"></i>
            {t('patientPortal')}
          </div>
          <div className="d-flex align-items-center gap-2 mt-2 mt-md-0">
            <span style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.9)', fontWeight: 600 }}>
              {t('language')}:
            </span>
            <LanguageSelector variant="pills" />
          </div>
        </div>

        <div className={styles.welcomeText}>
          <h3>
            {t('welcomeBack')} {currentUser?.firstName} {currentUser?.lastName}!
          </h3>
          <p className={styles.welcomeSubtitle}>
            {t('dashboardSubtitle')}
          </p>
          <div className={styles.horizontalLine}></div>
          <div className="d-flex flex-wrap align-items-center gap-3">
            <div className={styles.welcomeStats}>
              <i className="fa fa-calendar-check-o me-2"></i>
              {moment().format('dddd, MMMM Do YYYY')}
            </div>

            <button
              type="button"
              onClick={() => setAssistantModalOpen(true)}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                borderRadius: '20px',
                padding: '4px 14px',
                fontSize: '0.825rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.2s',
              }}
            >
              <TranslateIcon sx={{ fontSize: 16 }} />
              {t('openAssistant')}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="container-fluid px-3 px-md-4 mt-n4" style={{ position: 'relative', zIndex: 4 }}>
        <div className="row g-4 justify-content-center">
          {/* 1. Upcoming Appointment Card */}
          <div className="col-12 col-lg-6">
            <div className={styles.contentCard}>
              <div className={styles.cardHeaderCustom}>
                <div className="d-flex align-items-center">
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: '#eff6ff',
                      color: '#2563eb',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 12,
                      fontSize: 16,
                    }}
                  >
                    <CalendarMonthIcon fontSize="small" />
                  </div>
                  <h5 className="card-title mb-0 fw-bold text-dark" style={{ fontSize: '1.05rem' }}>
                    {t('upcomingAppointment')}
                  </h5>
                </div>
                <NavLink to="/appointments" className="btn btn-sm btn-outline-primary rounded-pill px-3 fw-semibold">
                  {t('bookNewAppointment')}
                </NavLink>
              </div>

              <div className="card-body p-4">
                {firstAppointmentInFuture?.appointmentDate ? (
                  <div className={styles.patientAppCard}>
                    <div className={styles.dateBadge}>
                      <div className={styles.dateNumber}>{getAppDate(firstAppointmentInFuture.appointmentDate)}</div>
                      <div className={styles.dateMonth}>{getAppMonth(firstAppointmentInFuture.appointmentDate)}</div>
                      <div className={styles.dateYear}>{getAppYear(firstAppointmentInFuture.appointmentDate)}</div>
                    </div>

                    <div className={styles.appInfo}>
                      <div className="d-flex justify-content-between align-items-start">
                        <h5 className="mb-1 text-dark fw-bold">
                          Dr. {firstAppointmentInFuture?.doctorId?.userId?.firstName} {firstAppointmentInFuture?.doctorId?.userId?.lastName}
                        </h5>
                        <button
                          type="button"
                          onClick={() => {
                            const narration = `${t('upcomingAppointment')}: Dr. ${firstAppointmentInFuture?.doctorId?.userId?.firstName} ${firstAppointmentInFuture?.doctorId?.userId?.lastName}, ${firstAppointmentInFuture?.doctorId?.department || 'General Medicine'}, ${t('appointmentTime')}: ${firstAppointmentInFuture?.appointmentTime}.`;
                            handleAudioSpeak(narration, 'app');
                          }}
                          className="btn btn-sm btn-light border rounded-pill px-2 py-1 text-primary"
                          title={t('listenAudio')}
                        >
                          {speakingSection === 'app' ? <StopIcon sx={{ fontSize: 16, color: '#ef4444' }} /> : <VolumeUpIcon sx={{ fontSize: 16 }} />}
                          <span className="ms-1 small fw-bold">{t('listenAudio')}</span>
                        </button>
                      </div>

                      <span className="badge bg-primary-subtle text-primary border border-primary-subtle mb-3">
                        {firstAppointmentInFuture?.doctorId?.department || 'General Medicine'}
                      </span>

                      <div className="text-secondary small d-flex align-items-center mb-1.5">
                        <AccessTimeIcon sx={{ fontSize: 16, color: '#0d9488', mr: 1 }} />
                        <strong className="text-dark me-1">{t('appointmentTime')}:</strong>
                        <span>{firstAppointmentInFuture?.appointmentTime}</span>
                      </div>

                      <div className="text-secondary small d-flex align-items-center">
                        <PlaceIcon sx={{ fontSize: 16, color: '#ef4444', mr: 1 }} />
                        <strong className="text-dark me-1">{t('location')}:</strong>
                        <span>{t('clinicLocation')}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-5">
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: '50%',
                        backgroundColor: '#f1f5f9',
                        color: '#94a3b8',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 16px auto',
                        fontSize: 28,
                      }}
                    >
                      <CalendarMonthIcon sx={{ fontSize: 32 }} />
                    </div>
                    <h6 className="fw-bold text-dark mb-1">{t('noUpcomingAppointments')}</h6>
                    <p className="text-muted small mb-4">{t('noUpcomingDesc')}</p>
                    <Button
                      variant="contained"
                      startIcon={<BookOnlineIcon />}
                      component={NavLink}
                      to="/appointments"
                      sx={{
                        textTransform: 'none',
                        borderRadius: '12px',
                        px: 3,
                        py: 1,
                        backgroundColor: '#0d9488',
                        fontWeight: 700,
                        '&:hover': { backgroundColor: '#0f766e' },
                      }}
                    >
                      {t('scheduleConsultationNow')}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 2. Recent Medical History & Prescriptions Card */}
          <div className="col-12 col-lg-6">
            <div className={styles.contentCard}>
              <div className={styles.cardHeaderCustom}>
                <div className="d-flex align-items-center">
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: '#ecfdf5',
                      color: '#059669',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 12,
                      fontSize: 16,
                    }}
                  >
                    <MedicationIcon fontSize="small" />
                  </div>
                  <h5 className="card-title mb-0 fw-bold text-dark" style={{ fontSize: '1.05rem' }}>
                    {t('recentMedicalHistory')}
                  </h5>
                </div>
                <NavLink to="/prescriptions" className="btn btn-sm btn-outline-success rounded-pill px-3 fw-semibold">
                  {t('viewAllPrescriptions')}
                </NavLink>
              </div>

              <div className="card-body p-4">
                {prescriptions && prescriptions.length > 0 && prescriptions[0]?.appointmentId ? (
                  <div className={styles.patientAppCard}>
                    <div
                      className={styles.dateBadge}
                      style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}
                    >
                      <div className={styles.dateNumber}>
                        {getAppDate(prescriptions[0]?.appointmentId?.appointmentDate)}
                      </div>
                      <div className={styles.dateMonth}>
                        {getAppMonth(prescriptions[0]?.appointmentId?.appointmentDate)}
                      </div>
                      <div className={styles.dateYear}>
                        {getAppYear(prescriptions[0]?.appointmentId?.appointmentDate)}
                      </div>
                    </div>

                    <div className={styles.appInfo}>
                      <div className="d-flex justify-content-between align-items-start">
                        <h5 className="mb-1 text-dark fw-bold">
                          Dr. {prescriptions[0]?.appointmentId?.doctorId?.userId?.firstName}{' '}
                          {prescriptions[0]?.appointmentId?.doctorId?.userId?.lastName}
                        </h5>
                        <button
                          type="button"
                          onClick={() => {
                            const remarkText = prescriptions[0]?.remarks || t('noRemarks');
                            const narration = `${t('physicianRemarks')}: ${remarkText}`;
                            handleAudioSpeak(narration, 'rx');
                          }}
                          className="btn btn-sm btn-light border rounded-pill px-2 py-1 text-success"
                          title={t('listenAudio')}
                        >
                          {speakingSection === 'rx' ? <StopIcon sx={{ fontSize: 16, color: '#ef4444' }} /> : <VolumeUpIcon sx={{ fontSize: 16 }} />}
                          <span className="ms-1 small fw-bold">{t('listenAudio')}</span>
                        </button>
                      </div>

                      <span className="badge bg-success-subtle text-success border border-success-subtle mb-3">
                        {prescriptions[0]?.appointmentId?.doctorId?.department || 'Consultant'}
                      </span>

                      {/* Prescribed Medicines Pills */}
                      <div className="mb-2">
                        <strong className="small text-secondary d-block mb-1.5">
                          {t('prescribedMedicines')}:
                        </strong>
                        {prescriptions[0]?.prescribedMed && prescriptions[0].prescribedMed.length > 0 ? (
                          <div className="d-flex flex-wrap gap-2">
                            {prescriptions[0].prescribedMed.map((med, idx) => (
                              <span key={idx} className="badge bg-white text-dark border p-2 text-start rounded-3 shadow-xs">
                                <span className="fw-bold text-success">{med?.medicineId?.name || 'Medicine'}</span>
                                <span className="text-muted ms-1.5">({med?.qty} qty &bull; {med?.dosage})</span>
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-muted small fst-italic">{t('noMedicationsPrescribed')}</span>
                        )}
                      </div>

                      {/* Physician Remarks Box with Read Aloud */}
                      <div className="text-secondary small mb-3">
                        <strong>{t('physicianRemarks')}:</strong>
                        <div className="mt-1 p-2.5 bg-white rounded-3 text-dark border d-flex justify-content-between align-items-center">
                          <span>{prescriptions[0]?.remarks || t('noRemarks')}</span>
                        </div>
                      </div>

                      <NavLink
                        to="/prescriptions"
                        className="btn btn-sm btn-outline-success rounded-pill px-3 fw-semibold d-inline-flex align-items-center gap-1.5"
                      >
                        <ReceiptLongIcon sx={{ fontSize: 16 }} />
                        {t('viewFullPrescription')}
                      </NavLink>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-5">
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: '50%',
                        backgroundColor: '#f1f5f9',
                        color: '#94a3b8',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 16px auto',
                        fontSize: 28,
                      }}
                    >
                      <MedicationIcon sx={{ fontSize: 32 }} />
                    </div>
                    <h6 className="fw-bold text-dark mb-1">{t('noMedicalHistory')}</h6>
                    <p className="text-muted small">{t('noMedicalHistoryDesc')}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Language & Health Assistant Quick Action Banner */}
        <div className="mt-4 mb-2">
          <div
            style={{
              background: 'linear-gradient(135deg, #f0fdfa 0%, #e6fffa 100%)',
              border: '1.5px solid #a7f3d0',
              borderRadius: '18px',
              padding: '20px 24px',
              display: 'flex',
              flexDirection: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <div className="d-flex align-items-center gap-3">
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  backgroundColor: '#0d9488',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                  boxShadow: '0 4px 10px rgba(13, 148, 136, 0.3)',
                }}
              >
                <TranslateIcon />
              </div>
              <div>
                <h5 className="fw-bold text-dark mb-1" style={{ fontSize: '1.05rem' }}>
                  {t('assistantTitle')}
                </h5>
                <p className="text-secondary small mb-0">
                  {t('assistantSubtitle')}
                </p>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2">
              <Button
                variant="contained"
                onClick={() => setAssistantModalOpen(true)}
                startIcon={<SupportAgentIcon />}
                sx={{
                  textTransform: 'none',
                  borderRadius: '12px',
                  px: 3,
                  py: 1,
                  backgroundColor: '#0d9488',
                  fontWeight: 700,
                  boxShadow: '0 4px 12px rgba(13, 148, 136, 0.25)',
                  '&:hover': { backgroundColor: '#0f766e' },
                }}
              >
                {t('openAssistant')}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <PatientLanguageAssistantModal
        open={assistantModalOpen}
        onClose={() => setAssistantModalOpen(false)}
      />
    </Box>
  );
}
