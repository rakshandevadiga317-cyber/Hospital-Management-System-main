import React, { useState } from 'react';
import { useLanguage } from '../../Context/LanguageContext';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import StopIcon from '@mui/icons-material/Stop';
import TranslateIcon from '@mui/icons-material/Translate';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import LanguageSelector from './LanguageSelector';

export default function PatientLanguageAssistantModal({ open, onClose }) {
  const { language, t, speakText, stopSpeaking, medicalGlossary } = useLanguage();
  const [selectedGlossaryItem, setSelectedGlossaryItem] = useState(medicalGlossary[0]);
  const [activeTab, setActiveTab] = useState('dosage'); // 'dosage' | 'dept' | 'emergency'
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = (text) => {
    setIsSpeaking(true);
    speakText(text, language);
    setTimeout(() => {
      setIsSpeaking(false);
    }, 4000);
  };

  const handleStop = () => {
    stopSpeaking();
    setIsSpeaking(false);
  };

  const filteredGlossary = medicalGlossary.filter(item => {
    if (activeTab === 'dosage') return item.category === 'dosage';
    if (activeTab === 'dept') return item.category === 'dept';
    return true;
  });

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '20px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          overflow: 'hidden',
        }
      }}
    >
      <DialogTitle
        sx={{
          m: 0,
          p: 3,
          background: 'linear-gradient(135deg, #0d9488 0%, #065f46 100%)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '12px',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
            }}
          >
            <TranslateIcon />
          </div>
          <div>
            <div style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.8px', opacity: 0.9, fontWeight: 600 }}>
              {t('assistantBadge')}
            </div>
            <h5 style={{ margin: 0, fontWeight: 700, fontSize: '1.25rem' }}>
              {t('assistantTitle')}
            </h5>
          </div>
        </div>
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            color: '#ffffff',
            '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.15)' }
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: { xs: 2.5, sm: 3.5 }, backgroundColor: '#f8fafc' }}>
        {/* Language Selection Header */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: '16px',
            padding: '16px 20px',
            border: '1px solid #e2e8f0',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '20px',
          }}
        >
          <div>
            <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.95rem' }}>
              {t('assistantSubtitle')}
            </div>
            <div style={{ fontSize: '0.825rem', color: '#64748b', marginTop: '2px' }}>
              {language === 'kn' ? 'ಆಯ್ಕೆಮಾಡಿದ ಭಾಷೆ: ಕನ್ನಡ' : language === 'hi' ? 'चयनित भाषा: हिन्दी' : 'Selected Language: English'}
            </div>
          </div>
          <LanguageSelector showLabel={true} />
        </div>

        {/* Tab Navigation */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            borderBottom: '2px solid #e2e8f0',
            paddingBottom: '12px',
            marginBottom: '20px',
            overflowX: 'auto',
          }}
        >
          <button
            type="button"
            onClick={() => {
              setActiveTab('dosage');
              setSelectedGlossaryItem(medicalGlossary.find(i => i.category === 'dosage'));
            }}
            style={{
              border: 'none',
              borderRadius: '10px',
              padding: '8px 18px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.875rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: activeTab === 'dosage' ? '#0d9488' : '#e2e8f0',
              color: activeTab === 'dosage' ? '#ffffff' : '#475569',
              transition: 'all 0.2s',
            }}
          >
            <MedicalServicesIcon sx={{ fontSize: 18 }} />
            {t('dosageGuideTitle')}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('dept');
              setSelectedGlossaryItem(medicalGlossary.find(i => i.category === 'dept'));
            }}
            style={{
              border: 'none',
              borderRadius: '10px',
              padding: '8px 18px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.875rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: activeTab === 'dept' ? '#0d9488' : '#e2e8f0',
              color: activeTab === 'dept' ? '#ffffff' : '#475569',
              transition: 'all 0.2s',
            }}
          >
            <LocalHospitalIcon sx={{ fontSize: 18 }} />
            {t('departmentGuideTitle')}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('emergency')}
            style={{
              border: 'none',
              borderRadius: '10px',
              padding: '8px 18px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.875rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: activeTab === 'emergency' ? '#dc2626' : '#e2e8f0',
              color: activeTab === 'emergency' ? '#ffffff' : '#475569',
              transition: 'all 0.2s',
            }}
          >
            <PhoneInTalkIcon sx={{ fontSize: 18 }} />
            {t('emergencyHelpTitle')}
          </button>
        </div>

        {/* Content Tabs */}
        {activeTab !== 'emergency' ? (
          <div className="row g-3">
            {/* List on Left */}
            <div className="col-12 col-md-5">
              <label style={{ fontSize: '0.825rem', fontWeight: 700, color: '#334155', marginBottom: '8px', display: 'block' }}>
                {t('typeOrSelectTerm')}
              </label>
              <div
                style={{
                  maxHeight: '320px',
                  overflowY: 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  paddingRight: '6px',
                }}
              >
                {filteredGlossary.map((item, idx) => {
                  const isSelected = selectedGlossaryItem?.term === item.term;
                  return (
                    <div
                      key={idx}
                      onClick={() => setSelectedGlossaryItem(item)}
                      style={{
                        padding: '12px 14px',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        border: isSelected ? '2px solid #0d9488' : '1px solid #e2e8f0',
                        backgroundColor: isSelected ? '#ecfdf5' : '#ffffff',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <div style={{ fontWeight: 700, color: isSelected ? '#065f46' : '#1e293b', fontSize: '0.9rem' }}>
                        {item.term}
                      </div>
                      <div
                        style={{
                          fontSize: '0.8rem',
                          color: '#64748b',
                          marginTop: '4px',
                          display: '-webkit-box',
                          WebkitLineClamp: 1,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {item[language] || item.en}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected Card on Right with Voice Assistance */}
            <div className="col-12 col-md-7">
              {selectedGlossaryItem && (
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    border: '1px solid #cbd5e1',
                    padding: '24px',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                      <span
                        style={{
                          backgroundColor: '#ecfdf5',
                          color: '#047857',
                          fontWeight: 700,
                          fontSize: '0.8rem',
                          padding: '4px 10px',
                          borderRadius: '8px',
                          border: '1px solid #a7f3d0',
                        }}
                      >
                        {selectedGlossaryItem.category === 'dosage' ? 'Prescription Rule' : 'Specialist Department'}
                      </span>
                    </div>

                    <h4 style={{ fontWeight: 800, color: '#0f172a', fontSize: '1.25rem', marginBottom: '12px' }}>
                      {selectedGlossaryItem.term}
                    </h4>

                    <div style={{ marginBottom: '16px' }}>
                      <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#0d9488', fontWeight: 700, marginBottom: '4px' }}>
                        {t('explainLabel')} ({language === 'kn' ? 'ಕನ್ನಡ' : language === 'hi' ? 'हिन्दी' : 'English'})
                      </div>
                      <p
                        style={{
                          fontSize: '1.05rem',
                          fontWeight: 600,
                          color: '#1e293b',
                          lineHeight: 1.6,
                          backgroundColor: '#f8fafc',
                          padding: '14px',
                          borderRadius: '12px',
                          border: '1px solid #e2e8f0',
                        }}
                      >
                        {selectedGlossaryItem[language] || selectedGlossaryItem.en}
                      </p>
                    </div>

                    {language !== 'en' && (
                      <div style={{ marginTop: '10px' }}>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>
                          English Reference:
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#64748b', fontStyle: 'italic', marginTop: '2px' }}>
                          "{selectedGlossaryItem.en}"
                        </div>
                      </div>
                    )}
                  </div>

                  <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid #f1f5f9', display: 'flex', gap: '10px' }}>
                    <button
                      type="button"
                      onClick={() => handleSpeak(selectedGlossaryItem[language] || selectedGlossaryItem.en)}
                      style={{
                        flex: 1,
                        backgroundColor: '#0d9488',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '12px',
                        padding: '10px 16px',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        boxShadow: '0 4px 10px rgba(13, 148, 136, 0.3)',
                      }}
                    >
                      <VolumeUpIcon />
                      {t('readExplanation')}
                    </button>
                    {isSpeaking && (
                      <button
                        type="button"
                        onClick={handleStop}
                        style={{
                          backgroundColor: '#ef4444',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '12px',
                          padding: '10px 16px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                        }}
                      >
                        <StopIcon />
                        {t('stopAudio')}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Emergency Support Tab */
          <div style={{ padding: '8px 0' }}>
            <div className="row g-3">
              <div className="col-12 col-md-4">
                <div
                  style={{
                    backgroundColor: '#fef2f2',
                    border: '1.5px solid #fecaca',
                    borderRadius: '16px',
                    padding: '20px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#dc2626', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto' }}>
                    <i className="fa-solid fa-truck-medical fs-5"></i>
                  </div>
                  <h6 style={{ fontWeight: 700, color: '#991b1b', marginBottom: '8px' }}>
                    {language === 'kn' ? 'ತುರ್ತು ಆಂಬ್ಯುಲೆನ್ಸ್' : language === 'hi' ? 'आपातकालीन एम्बुलेंस' : 'Emergency Ambulance'}
                  </h6>
                  <p style={{ fontSize: '1.1rem', fontWeight: 800, color: '#b91c1c', margin: 0 }}>
                    108
                  </p>
                  <p style={{ fontSize: '0.85rem', color: '#7f1d1d', marginTop: '4px', marginBottom: 0 }}>
                    +91 80 2345 6789
                  </p>
                </div>
              </div>

              <div className="col-12 col-md-4">
                <div
                  style={{
                    backgroundColor: '#eff6ff',
                    border: '1.5px solid #bfdbfe',
                    borderRadius: '16px',
                    padding: '20px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#2563eb', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto' }}>
                    <i className="fa-solid fa-hospital-user fs-5"></i>
                  </div>
                  <h6 style={{ fontWeight: 700, color: '#1e40af', marginBottom: '8px' }}>
                    {language === 'kn' ? 'ಆಸ್ಪತ್ರೆ ಸ್ವಾಗತ ಮೇಜು' : language === 'hi' ? 'अस्पताल हेल्पडेस्क' : 'Hospital Helpdesk'}
                  </h6>
                  <p style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1d4ed8', margin: 0 }}>
                    +91 80 2345 6700
                  </p>
                  <p style={{ fontSize: '0.85rem', color: '#1e3a8a', marginTop: '4px', marginBottom: 0 }}>
                    24/7 Patient Assistance
                  </p>
                </div>
              </div>

              <div className="col-12 col-md-4">
                <div
                  style={{
                    backgroundColor: '#ecfdf5',
                    border: '1.5px solid #a7f3d0',
                    borderRadius: '16px',
                    padding: '20px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#059669', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto' }}>
                    <i className="fa-solid fa-capsules fs-5"></i>
                  </div>
                  <h6 style={{ fontWeight: 700, color: '#065f46', marginBottom: '8px' }}>
                    {language === 'kn' ? '24-ಗಂಟೆ ಔಷಧಾಲಯ' : language === 'hi' ? '24-घंटे फार्मेसी' : '24-Hour Pharmacy'}
                  </h6>
                  <p style={{ fontSize: '1.05rem', fontWeight: 800, color: '#047857', margin: 0 }}>
                    +91 80 2345 6711
                  </p>
                  <p style={{ fontSize: '0.85rem', color: '#064e3b', marginTop: '4px', marginBottom: 0 }}>
                    Medicines & Delivery
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
