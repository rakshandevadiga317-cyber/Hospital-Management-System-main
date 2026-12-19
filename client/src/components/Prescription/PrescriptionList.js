import React, { useEffect, useState, useContext } from 'react';
import axios from "axios";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import PrescriptionTable from '../MUITable/PrescriptionTable';
import { UserContext } from '../../Context/UserContext';
import { useLanguage } from '../../Context/LanguageContext';
import LanguageSelector from '../Language/LanguageSelector';
import PatientLanguageAssistantModal from '../Language/PatientLanguageAssistantModal';
import TranslateIcon from '@mui/icons-material/Translate';
import { API_BASE_URL } from '../../config/api';

function PrescriptionList() {
    const { currentUser } = useContext(UserContext);
    const { t } = useLanguage();
    const params = new URLSearchParams(window.location.search);

    const [prescriptions, setPrescriptions] = useState([]);
    const [patientList, setPatientList] = useState([]);
    const [doctorList, setDoctorList] = useState([]);
    const [patientSelected, setPatientSelected] = useState(params.get('patientId') || "");
    const [doctorSelected, setDoctorSelected] = useState(params.get('doctorId') || "");
    const [loading, setLoading] = useState(true);
    const [assistantModalOpen, setAssistantModalOpen] = useState(false);

    const getPatients = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/patients`);
            setPatientList(response.data || []);
        } catch (err) {
            console.error("Error fetching patients:", err);
        }
    };

    const getDoctors = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/doctors`);
            setDoctorList(response.data || []);
        } catch (err) {
            console.error("Error fetching doctors:", err);
        }
    };

    const getPrescriptions = async () => {
        setLoading(true);
        try {
            let reqObj = {};
            if (patientSelected) reqObj.patientId = patientSelected;
            if (doctorSelected) reqObj.doctorId = doctorSelected;

            const response = await axios.post(`${API_BASE_URL}/prescriptions`, reqObj, {
                headers: {
                    authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            if (response.data.message === "success") {
                let respPrescription = response.data.prescriptions || [];
                let sortedList = respPrescription.sort((a, b) => {
                    const timeA = a?.appointmentId?.appointmentDate ? new Date(a.appointmentId.appointmentDate) : new Date(0);
                    const timeB = b?.appointmentId?.appointmentDate ? new Date(b.appointmentId.appointmentDate) : new Date(0);
                    return timeB - timeA;
                });
                setPrescriptions(sortedList);
            }
        } catch (err) {
            console.error("Error fetching prescriptions:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getPrescriptions();
        if (currentUser?.userType !== "Patient") {
            getPatients();
            getDoctors();
        }
    }, [patientSelected, doctorSelected]);

    return (
        <Box sx={{ p: { xs: 2, md: 4 }, width: '100%', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
                <div>
                    <h3 className="fw-bold text-dark mb-1">
                        <i className="fa-solid fa-receipt text-emerald-600 me-2" style={{ color: '#0d9488' }}></i>
                        {currentUser?.userType === "Patient" ? t('prescriptionsPageTitle') : "Prescriptions & Treatments"}
                    </h3>
                    <p className="text-muted small mb-0">
                        {currentUser?.userType === "Patient"
                            ? t('prescriptionsPageSubtitle')
                            : "Manage, filter, and review issued prescriptions"}
                    </p>
                </div>

                <div className="d-flex align-items-center gap-2">
                    <LanguageSelector variant="pills" />
                    {currentUser?.userType === "Patient" && (
                        <Button
                            variant="outlined"
                            size="small"
                            onClick={() => setAssistantModalOpen(true)}
                            startIcon={<TranslateIcon sx={{ fontSize: 16 }} />}
                            sx={{
                                textTransform: 'none',
                                fontSize: '0.825rem',
                                fontWeight: 700,
                                color: '#0d9488',
                                borderColor: '#a7f3d0',
                                backgroundColor: '#ecfdf5',
                                borderRadius: '20px',
                                px: 2,
                                '&:hover': {
                                    backgroundColor: '#d1fae5',
                                    borderColor: '#0d9488',
                                }
                            }}
                        >
                            {t('openAssistant')}
                        </Button>
                    )}
                </div>
            </div>

            {currentUser?.userType !== "Patient" && (
                <div className="card border-0 shadow-sm rounded-4 p-3 mb-4 bg-white">
                    <form onSubmit={(e) => { e.preventDefault(); getPrescriptions(); }}>
                        <div className="row g-3 align-items-center">
                            <div className="col-12 col-md-5">
                                <label className="form-label text-secondary small fw-semibold">Filter by Patient</label>
                                <select 
                                    name="patientId" 
                                    id="patientId" 
                                    className="form-select" 
                                    value={patientSelected}
                                    onChange={(e) => setPatientSelected(e.target.value)}
                                >
                                    <option value="">All Patients</option>
                                    {patientList.map((patient) => (
                                        <option key={patient._id} value={patient._id}>
                                            {patient.userId?.firstName} {patient.userId?.lastName}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {currentUser?.userType === "Admin" && (
                                <div className="col-12 col-md-5">
                                    <label className="form-label text-secondary small fw-semibold">Filter by Doctor</label>
                                    <select 
                                        name="doctorId" 
                                        id="doctorId" 
                                        className="form-select" 
                                        value={doctorSelected}
                                        onChange={(e) => setDoctorSelected(e.target.value)}
                                    >
                                        <option value="">All Doctors</option>
                                        {doctorList.map((doc) => (
                                            <option key={doc._id} value={doc._id}>
                                                Dr. {doc.userId?.firstName} {doc.userId?.lastName} ({doc.department || 'General'})
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div className="col-12 col-md-2 mt-md-4 pt-md-2">
                                <button type="button" className="btn btn-outline-secondary w-100" onClick={() => { setPatientSelected(""); setDoctorSelected(""); }}>
                                    Reset Filters
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            )}

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="text-muted small mt-2">Loading prescriptions...</p>
                </div>
            ) : (
                <PrescriptionTable prescriptionList={prescriptions} />
            )}

            <PatientLanguageAssistantModal
                open={assistantModalOpen}
                onClose={() => setAssistantModalOpen(false)}
            />
        </Box>
    );
}

export default PrescriptionList;
