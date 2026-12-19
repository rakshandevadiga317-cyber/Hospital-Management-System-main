import React, { useEffect, useState, useContext } from 'react';
import ErrorDialogueBox from '../MUIDialogueBox/ErrorDialogueBox';
import axios from "axios";
import Box from '@mui/material/Box';
import { UserContext } from '../../Context/UserContext';
import { useLanguage } from '../../Context/LanguageContext';
import LanguageSelector from '../Language/LanguageSelector';
import { API_BASE_URL } from '../../config/api';

function PatientProfile() {
  const { currentUser } = useContext(UserContext);
  const { t } = useLanguage();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('Male');
  const [dob, setDOB] = useState('');
  const [userId, setUserId] = useState('');
  const [passwordMatchDisplay, setPasswordMatchDisplay] = useState('none');
  const [patientId, setPatientId] = useState('');
  const [passwordValidationMessage, setPasswordValidationMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [errorDialogueBoxOpen, setErrorDialogueBoxOpen] = useState(false);
  const [errorList, setErrorList] = useState([]);
  const handleDialogueOpen = () => {
    setErrorDialogueBoxOpen(true);
  };
  const handleDialogueClose = () => {
    setErrorList([]);
    setErrorDialogueBoxOpen(false);
  };

  const getPatientById = async () => {
    try {
      let patientUserId = currentUser?.userId;
      if (!patientUserId) return;
      const response = await axios.get(`${API_BASE_URL}/profile/patient/${patientUserId}`);
      setPatientId(response.data._id);
      if (response.data.userId) {
        setFirstName(response.data.userId.firstName || '');
        setLastName(response.data.userId.lastName || '');
        setEmail(response.data.userId.email || '');
        setUsername(response.data.userId.username || '');
        setPassword('');
        setConfirmPassword('');
        setUserId(response.data.userId._id);
      }
      setPhone(response.data.phone || '');
      setAddress(response.data.address || '');
      setGender(response.data.gender || 'Male');
      if (response.data.dob) {
        setDOB(response.data.dob.split('T')[0]);
      }
    } catch (err) {
      console.error("Error fetching patient profile:", err);
    }
  };

  const updatePatient = async (e) => {
    e.preventDefault();
    setSuccessMessage('');
    try {
      const updatePayload = {
        firstName,
        lastName,
        username,
        email,
        phone,
        address,
        gender,
        dob,
        userId
      };
      if (password && password.trim().length > 0) {
        updatePayload.password = password;
        updatePayload.confirmPassword = confirmPassword;
      }
      await axios.patch(`${API_BASE_URL}/patients/${patientId}`, updatePayload);
      setSuccessMessage(t('profileSuccessMsg'));
      setPassword('');
      setConfirmPassword('');
      setTimeout(() => setSuccessMessage(''), 4000);
    } catch (error) {
      setErrorList(error.response?.data?.errors || [t('profileErrorMsg')]);
      handleDialogueOpen();
    }
  };

  useEffect(() => {
    if (password && password.length > 0 && password.trim().length <= 6 && !password.startsWith('$2b$')) {
      setPasswordValidationMessage('Password length must be greater than 6 characters');
    } else {
      setPasswordValidationMessage('');
    }
    if (password === confirmPassword) {
      setPasswordMatchDisplay('none');
    } else {
      setPasswordMatchDisplay('block');
    }
  }, [password, confirmPassword]);

  useEffect(() => {
    getPatientById();
  }, []);

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, width: '100%', maxWidth: '900px', margin: '0 auto' }}>
      <div className="card shadow-sm border-0 rounded-4 overflow-hidden bg-white">
        <div className="card-header bg-white border-bottom p-4 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div className="d-flex align-items-center">
            <div
              style={{
                width: 50,
                height: 50,
                borderRadius: 14,
                backgroundColor: '#ecfdf5',
                color: '#0d9488',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
                marginRight: 16,
              }}
            >
              <i className="fa-solid fa-user-circle"></i>
            </div>
            <div>
              <h4 className="mb-1 fw-bold text-dark">{t('profileTitle')}</h4>
              <p className="text-muted small mb-0">{t('profileSubtitle')}</p>
            </div>
          </div>
          <LanguageSelector variant="pills" />
        </div>

        <div className="card-body p-4">
          {successMessage && (
            <div className="alert alert-success d-flex align-items-center mb-4 rounded-3" role="alert">
              <i className="fa-solid fa-circle-check me-2"></i>
              <div>{successMessage}</div>
            </div>
          )}

          <form onSubmit={updatePatient}>
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label text-secondary fw-semibold small">
                  {t('firstName')} <span className="text-danger">*</span>
                </label>
                <input 
                  name="firstName" 
                  className="form-control rounded-3" 
                  type="text" 
                  required 
                  value={firstName} 
                  onChange={(e) => setFirstName(e.target.value)} 
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label text-secondary fw-semibold small">
                  {t('lastName')}
                </label>
                <input 
                  name="lastName" 
                  className="form-control rounded-3" 
                  type="text" 
                  value={lastName} 
                  onChange={(e) => setLastName(e.target.value)} 
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label text-secondary fw-semibold small">
                  Username <span className="text-danger">*</span>
                </label>
                <input 
                  name="username" 
                  className="form-control rounded-3" 
                  type="text" 
                  required 
                  value={username} 
                  onChange={(e) => setUsername(e.target.value)} 
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label text-secondary fw-semibold small">
                  {t('emailAddress')} <span className="text-danger">*</span>
                </label>
                <input 
                  name="email" 
                  className="form-control rounded-3" 
                  type="email" 
                  required 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label text-secondary fw-semibold small">
                  {t('phone')}
                </label>
                <input 
                  name="phone" 
                  className="form-control rounded-3" 
                  type="text" 
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)} 
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label text-secondary fw-semibold small">
                  {t('gender')}
                </label>
                <select 
                  name="gender" 
                  className="form-select rounded-3" 
                  value={gender} 
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option value="Male">{t('male')}</option>
                  <option value="Female">{t('female')}</option>
                  <option value="Other">{t('other')}</option>
                </select>
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label text-secondary fw-semibold small">
                  {t('dateOfBirth')}
                </label>
                <input 
                  name="dob" 
                  className="form-control rounded-3" 
                  type="date" 
                  value={dob} 
                  onChange={(e) => setDOB(e.target.value)} 
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label text-secondary fw-semibold small">
                  {t('address')}
                </label>
                <input 
                  name="address" 
                  className="form-control rounded-3" 
                  type="text" 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)} 
                  placeholder="Street, City, Karnataka"
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label text-secondary fw-semibold small">Password</label>
                <input 
                  name="password" 
                  className="form-control rounded-3" 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                />
                {passwordValidationMessage && (
                  <small className="text-danger mt-1 d-block">{passwordValidationMessage}</small>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label text-secondary fw-semibold small">Confirm Password</label>
                <input 
                  name="confirmPassword" 
                  className="form-control rounded-3" 
                  type="password" 
                  value={confirmPassword} 
                  onChange={(e) => setConfirmPassword(e.target.value)} 
                />
                <small className="text-danger mt-1" style={{ display: passwordMatchDisplay }}>
                  Passwords do not match
                </small>
              </div>
            </div>

            <div className="mt-4 pt-3 border-top d-flex justify-content-end">
              <button
                type="submit"
                className="btn btn-primary px-4 py-2 rounded-3 fw-bold"
                style={{ backgroundColor: '#0d9488', borderColor: '#0d9488' }}
              >
                <i className="fa-solid fa-floppy-disk me-2"></i> {t('saveProfileChanges')}
              </button>
            </div>
          </form>
        </div>
      </div>

      <ErrorDialogueBox
        open={errorDialogueBoxOpen}
        handleToClose={handleDialogueClose}
        ErrorTitle="Error: Edit Patient"
        ErrorList={errorList}
      />
    </Box>
  );
}

export default PatientProfile;
