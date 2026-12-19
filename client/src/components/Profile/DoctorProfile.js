import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from "react-router-dom";
import ErrorDialogueBox from '../MUIDialogueBox/ErrorDialogueBox';
import axios from "axios";
import Box from '@mui/material/Box';
import { UserContext } from '../../Context/UserContext';
import { API_BASE_URL } from '../../config/api';

function DoctorProfile() {
    const navigate = useNavigate();
    const { currentUser } = useContext(UserContext);
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [department, setDepartment] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [userId, setUserId] = useState('');
    const [doctorId, setDoctorId] = useState('');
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

    const getDoctorById = async () => {
        try {
            let doctorUserId = currentUser?.userId;
            if (!doctorUserId) return;
            const response = await axios.get(`${API_BASE_URL}/profile/doctor/${doctorUserId}`);
            setDoctorId(response.data._id);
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
            setDepartment(response.data.department || 'General Medicine');
        } catch (err) {
            console.error("Error fetching doctor profile:", err);
        }
    };

    const updateDoctorUser = async (e) => {
        e.preventDefault();
        setSuccessMessage('');
        try {
            const updatePayload = {
                firstName,
                lastName,
                username,
                email,
                phone,
                department,
                userId
            };
            if (password && password.trim().length > 0) {
                updatePayload.password = password;
                updatePayload.confirmPassword = confirmPassword;
            }
            await axios.patch(`${API_BASE_URL}/profile/doctor/${doctorId}`, updatePayload);
            setSuccessMessage('Doctor profile updated successfully!');
            setPassword('');
            setConfirmPassword('');
            setTimeout(() => setSuccessMessage(''), 4000);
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

    useEffect(() => {
        getDoctorById();
    }, []);

    return (
        <Box sx={{ p: { xs: 2, md: 4 }, width: '100%', maxWidth: '900px', margin: '0 auto' }}>
            <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
                <div className="card-header bg-white border-bottom p-4">
                    <div className="d-flex align-items-center">
                        <div className="bg-success-subtle text-success p-3 rounded-3 me-3">
                            <i className="fa fa-user-md fa-2x"></i>
                        </div>
                        <div>
                            <h4 className="mb-1 fw-bold text-dark">Physician Profile</h4>
                            <p className="text-muted small mb-0">Update your clinical qualifications, department assignment, and contact info</p>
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

                    <form onSubmit={updateDoctorUser}>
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
                                <label className="form-label text-secondary fw-semibold small">Phone Number</label>
                                <input 
                                    name="phone" 
                                    className="form-control" 
                                    type="text" 
                                    value={phone} 
                                    onChange={(e) => setPhone(e.target.value)} 
                                    placeholder="+1 (555) 000-0000"
                                />
                            </div>

                            <div className="col-12 col-md-6">
                                <label className="form-label text-secondary fw-semibold small">Department</label>
                                <select 
                                    name="department" 
                                    className="form-select" 
                                    value={department} 
                                    onChange={(e) => setDepartment(e.target.value)}
                                >
                                    <option value="General Medicine">General Medicine</option>
                                    <option value="Cardiology">Cardiology</option>
                                    <option value="Gynecology">Gynecology</option>
                                    <option value="Hematology">Hematology</option>
                                    <option value="Pediatrics">Pediatrics</option>
                                    <option value="Orthopedics">Orthopedics</option>
                                </select>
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
                                <i className="fa fa-save me-2"></i> Update Doctor Profile
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <ErrorDialogueBox
                open={errorDialogueBoxOpen}
                handleToClose={handleDialogueClose}
                ErrorTitle="Error: Edit Doctor"
                ErrorList={errorList}
            />
        </Box>
    );
}

export default DoctorProfile;
