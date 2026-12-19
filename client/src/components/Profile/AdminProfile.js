import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from "react-router-dom";
import ErrorDialogueBox from '../MUIDialogueBox/ErrorDialogueBox';
import axios from "axios";
import Box from '@mui/material/Box';
import { UserContext } from '../../Context/UserContext';
import { API_BASE_URL } from '../../config/api';

function AdminProfile() {
  const navigate = useNavigate();
  const { currentUser } = useContext(UserContext);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [userId, setUserId] = useState('');
  const [passwordMatchDisplay, setPasswordMatchDisplay] = useState('none');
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

  useEffect(() => {
    getAdminById();
  }, []);

  const getAdminById = async () => {
    try {
      let adminUserId = currentUser?.userId;
      if (!adminUserId) return;
      const response = await axios.get(`${API_BASE_URL}/profile/admin/${adminUserId}`);
      setUserId(response.data._id);
      setFirstName(response.data.firstName || '');
      setLastName(response.data.lastName || '');
      setEmail(response.data.email || '');
      setUsername(response.data.username || '');
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      console.error("Error fetching admin profile:", err);
    }
  };

  const updateAdmin = async (e) => {
    e.preventDefault();
    setSuccessMessage('');
    try {
      const updatePayload = {
        firstName,
        lastName,
        username,
        email
      };
      if (password && password.trim().length > 0) {
        updatePayload.password = password;
        updatePayload.confirmPassword = confirmPassword;
      }
      await axios.patch(`${API_BASE_URL}/profile/admin/${userId}`, updatePayload);
      setSuccessMessage('Profile updated successfully!');
      setPassword('');
      setConfirmPassword('');
      setTimeout(() => {
        setSuccessMessage('');
      }, 4000);
    } catch (error) {
      setErrorList(error.response?.data?.errors || ["Failed to update profile"]);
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

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, width: '100%', maxWidth: '900px', margin: '0 auto' }}>
      <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
        <div className="card-header bg-white border-bottom p-4">
          <div className="d-flex align-items-center">
            <div className="bg-primary-subtle text-primary p-3 rounded-3 me-3">
              <i className="fa fa-user-circle fa-2x"></i>
            </div>
            <div>
              <h4 className="mb-1 fw-bold text-dark">Administrator Profile</h4>
              <p className="text-muted small mb-0">Manage your system credentials and administrative contact details</p>
            </div>
          </div>
        </div>

        <div className="card-body p-4">
          {successMessage && (
            <div className="alert alert-success d-flex align-items-center mb-4" role="alert">
              <i className="fa fa-check-circle me-2"></i>
              <div>{successMessage}</div>
            </div>
          )}

          <form onSubmit={updateAdmin}>
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label text-secondary fw-semibold small">First Name <span className="text-danger">*</span></label>
                <input 
                  name="firstName" 
                  className="form-control" 
                  type="text" 
                  required 
                  value={firstName} 
                  onChange={(e) => setFirstName(e.target.value)} 
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label text-secondary fw-semibold small">Last Name</label>
                <input 
                  name="lastName" 
                  className="form-control" 
                  type="text" 
                  value={lastName} 
                  onChange={(e) => setLastName(e.target.value)} 
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label text-secondary fw-semibold small">Username <span className="text-danger">*</span></label>
                <input 
                  name="username" 
                  className="form-control" 
                  type="text" 
                  required 
                  value={username} 
                  onChange={(e) => setUsername(e.target.value)} 
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label text-secondary fw-semibold small">Email Address <span className="text-danger">*</span></label>
                <input 
                  name="email" 
                  className="form-control" 
                  type="email" 
                  required 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label text-secondary fw-semibold small">Password</label>
                <input 
                  name="password" 
                  className="form-control" 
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
                  className="form-control" 
                  type="password" 
                  value={confirmPassword} 
                  onChange={(e) => setConfirmPassword(e.target.value)} 
                />
                <small className="text-danger mt-1" style={{ display: passwordMatchDisplay }}>
                  Passwords do not match
                </small>
              </div>
            </div>

            <div className="mt-4 pt-2 border-top d-flex justify-content-end">
              <button type="submit" className="btn btn-primary px-4 py-2">
                <i className="fa fa-save me-2"></i> Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>

      <ErrorDialogueBox
        open={errorDialogueBoxOpen}
        handleToClose={handleDialogueClose}
        ErrorTitle="Profile Update Error"
        ErrorList={errorList}
      />
    </Box>
  );
}

export default AdminProfile;
