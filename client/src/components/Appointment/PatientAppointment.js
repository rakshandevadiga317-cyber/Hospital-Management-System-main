import React, { useContext, useEffect, useState } from 'react';
import styles from './Appointment.module.css';
import { useNavigate } from "react-router-dom";
import ErrorDialogueBox from '../MUIDialogueBox/ErrorDialogueBox';
import { UserContext } from '../../Context/UserContext';
import { useLanguage } from '../../Context/LanguageContext';
import Box from '@mui/material/Box';
import MyCalendar from '../Datepicker/MyCalendar';
import moment from "moment";
import axios from "axios";
import { BootstrapDialog, BootstrapDialogTitle } from "../MUIDialogueBox/BoostrapDialogueBox";
import DialogContent from '@mui/material/DialogContent';
import AppointmentForm from '../Forms/AppointmentForm';
import AppointmentTable from '../MUITable/AppointmentTable';
import LanguageSelector from '../Language/LanguageSelector';
import PatientLanguageAssistantModal from '../Language/PatientLanguageAssistantModal';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import TranslateIcon from '@mui/icons-material/Translate';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import Typography from '@mui/material/Typography';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { API_BASE_URL } from '../../config/api';

function PatientAppointment() {
    const navigate = useNavigate();
    const { currentUser } = useContext(UserContext);
    const { t, language } = useLanguage();

    const [clickedTimeSlot, setClickedTimeSlot] = useState('');
    const [date, setDate] = useState(new Date());
    const [availableSlots, setAvailableSlots] = useState([]);
    const [bookedSlots, setBookedSlots] = useState([]);
    const [bookedAppointments, setBookedAppointments] = useState([]);

    const [departmentList, setDepartmentList] = useState([]);
    const [doctorList, setDoctorList] = useState([]);
    const [patientList, setPatientList] = useState([]);

    const [departmentSelected, setDepartmentSelected] = useState("");
    const [doctorSelected, setDoctorSelected] = useState("");
    const [assistantModalOpen, setAssistantModalOpen] = useState(false);

    const handleDepartmentChange = (event) => {
        setDepartmentSelected(event.target.value);
        setDoctorSelected("");
    };
    const handleDoctorChange = (event) => {
        setDoctorSelected(event.target.value);
    };

    const [errorDialogueBoxOpen, setErrorDialogueBoxOpen] = useState(false);
    const [errorList, setErrorList] = useState([]);
    const handleErrorDialogueOpen = () => {
        setErrorDialogueBoxOpen(true);
    };
    const handleErrorDialogueClose = () => {
        setErrorList([]);
        setErrorDialogueBoxOpen(false);
    };

    const [openDialgueBox, setOpenDialgueBox] = React.useState(false);
    const [bookingSuccessModalOpen, setBookingSuccessModalOpen] = useState(false);
    const [bookingSuccessSnackbarOpen, setBookingSuccessSnackbarOpen] = useState(false);
    const [confirmedBookingDetails, setConfirmedBookingDetails] = useState(null);

    const handleClickOpen = () => {
        setOpenDialgueBox(true);
    };
    const handleClose = () => {
        setOpenDialgueBox(false);
    };

    const addAppointmentFormSubmitted = async (event) => {
        event.preventDefault();
        const form = document.forms.addAppointment;
        const appDateValue = (form.appDate && form.appDate.value) || formatDateForDateInput(date);
        const appTimeValue = (form.appTime && form.appTime.value) || clickedTimeSlot;
        const doctorIdValue = (form.doctor && form.doctor.value) || doctorSelected;
        const patientIdValue = (form.patient && form.patient.value) || (currentUser && currentUser.patientId);

        let reqObj = {
            "appDate": appDateValue,
            "appTime": appTimeValue,
            "doctorId": doctorIdValue,
            "patientId": patientIdValue
        };

        try {
            let response = await axios.put(`${API_BASE_URL}/appointments/`,
                reqObj,
                {
                    headers: {
                        authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );
            if (response.data.message === "success") {
                const bookedDoc = doctorList.find(d => String(d._id) === String(doctorIdValue));
                const docName = bookedDoc 
                    ? `Dr. ${bookedDoc.userId?.firstName || ''} ${bookedDoc.userId?.lastName || ''} (${bookedDoc.department || ''})`
                    : '';

                setConfirmedBookingDetails({
                    date: appDateValue,
                    time: appTimeValue,
                    doctorName: docName
                });

                handleClose();
                setBookingSuccessModalOpen(true);
                setBookingSuccessSnackbarOpen(true);
                getAvailableSlots();
                getBookedSlots();
            } else {
                setErrorList([response.data.message || "Failed to book appointment. Please try again."]);
                handleErrorDialogueOpen();
            }
        } catch (error) {
            const errs = error.response?.data?.errors || [error.message || "Could not book appointment. Please try again."];
            setErrorList(errs);
            handleErrorDialogueOpen();
        }
    };

    const getformDate = (mydate) => {
        if (!mydate) return new Date();
        const parts = mydate.split('-');
        return new Date(+parts[0], parts[1] - 1, +parts[2], 12);
    };

    const formatDateForDateInput = (dateOfJoining) => {
        return moment(new Date(dateOfJoining)).format('YYYY-MM-DD');
    };

    const slotClicked = (slot) => {
        setClickedTimeSlot(slot);
        handleClickOpen();
    };

    const getAvailableSlots = async () => {
        if (doctorSelected) {
            let response = await axios.post(`${API_BASE_URL}/appointments`,
                {
                    'isTimeSlotAvailable': true,
                    'appDate': formatDateForDateInput(date),
                    'doctorID': doctorSelected
                },
                {
                    headers: {
                        authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );
            if (response.data.message === "success") {
                let aptms = response.data.appointments || [];
                let slots = aptms.map(apt => apt.appointmentTime);
                slots.sort((a, b) => {
                    const timeA = new Date(`01/01/2000 ${a}`);
                    const timeB = new Date(`01/01/2000 ${b}`);
                    return timeA - timeB;
                });
                setAvailableSlots(slots);
            }
        } else {
            setAvailableSlots([]);
        }
    };

    const getBookedSlots = async () => {
        if (doctorSelected) {
            let response = await axios.post(`${API_BASE_URL}/appointments`,
                {
                    'isTimeSlotAvailable': false,
                    'appDate': formatDateForDateInput(date),
                    'doctorID': doctorSelected
                },
                {
                    headers: {
                        authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );
            if (response.data.message === "success") {
                let aptms = response.data.appointments || [];
                let sortedAptms = aptms.sort((a, b) => {
                    const timeA = new Date(`01/01/2000 ${a['appointmentTime']}`);
                    const timeB = new Date(`01/01/2000 ${b["appointmentTime"]}`);
                    return timeA - timeB;
                });
                setBookedAppointments(sortedAptms);

                let slots = aptms.map(apt => apt.appointmentTime);
                slots.sort((a, b) => {
                    const timeA = new Date(`01/01/2000 ${a}`);
                    const timeB = new Date(`01/01/2000 ${b}`);
                    return timeA - timeB;
                });
                setBookedSlots(slots);
            }
        } else {
            setBookedSlots([]);
            setBookedAppointments([]);
        }
    };

    const deleteBookedSlots = async (appId) => {
        let response = await axios.delete(`${API_BASE_URL}/appointments/`,
            {
                headers: {
                    authorization: `Bearer ${localStorage.getItem("token")}`,
                },
                data: {
                    appointmentId: appId,
                },
            }
        );
        if (response.data.message === "success") {
            getAvailableSlots();
            getBookedSlots();
        }
    };

    const getDoctorList = async () => {
        try {
            let response = await axios.get(`${API_BASE_URL}/doctors`, {
                headers: {
                    authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });
            let doctors = response.data || [];
            if (doctors.length > 0) {
                if (!departmentSelected) {
                    setDoctorList(doctors);
                } else {
                    let filteredDocs = doctors.filter((doc) => doc.department === departmentSelected);
                    setDoctorList(filteredDocs);
                }
            }
        } catch (err) {
            console.error("Error fetching doctor list:", err);
        }
    };

    const getDepartmentList = async () => {
        try {
            let response = await axios.get(`${API_BASE_URL}/departments`, {
                headers: {
                    authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });
            let departments = response.data.departments || [];
            if (departments.length > 0) {
                setDepartmentList(departments);
            }
        } catch (err) {
            console.error("Error fetching department list:", err);
        }
    };

    const getPatients = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/patients`);
            setPatientList(response.data || []);
        } catch (err) {
            console.error("Error fetching patients:", err);
        }
    };

    useEffect(() => {
        getDepartmentList();
        getDoctorList();
        getAvailableSlots();
        getBookedSlots();
        getPatients();
    }, [date, departmentSelected, doctorSelected]);

    return (
        <Box id={styles.appointmentMain} component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 4 } }}>
            {/* Header Title with Language Switcher */}
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
                <div>
                    <h3 className={styles.pageTitle} style={{ margin: 0 }}>
                        <i className="fa-solid fa-calendar-check text-emerald-600 me-2" style={{ color: '#0d9488' }}></i>
                        {t('appointmentBookingTitle')}
                    </h3>
                    <p className="text-muted small mt-1 mb-0">
                        {t('appointmentBookingDesc')}
                    </p>
                </div>
                <div className="d-flex align-items-center gap-2">
                    <LanguageSelector variant="pills" />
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
                </div>
            </div>

            {/* Grid for Calendar and Slot selection */}
            <div id={styles.slotGrid}>
                {/* Left: Interactive Calendar */}
                <div id={styles.calendarDiv}>
                    <div className="w-100">
                        <div className="d-flex align-items-center mb-3 text-secondary small fw-bold">
                            <CalendarMonthIcon sx={{ fontSize: 18, color: '#0d9488', mr: 1 }} />
                            <span>{t('step3SelectDate')}</span>
                        </div>
                        <MyCalendar date={date} setDate={setDate} />
                    </div>
                </div>

                {/* Right: Department, Doctor & Slot Selection */}
                <div id={styles.slotCreationDiv}>
                    <div className="card border-0 shadow-xs rounded-4 p-3 mb-4 bg-light">
                        <div className="row g-3">
                            {/* Step 1: Department */}
                            <div className="col-12 col-md-6">
                                <label htmlFor="department" className="form-label text-dark small fw-bold d-flex align-items-center">
                                    <LocalHospitalIcon sx={{ fontSize: 16, color: '#0d9488', mr: 0.8 }} />
                                    {t('step1SelectDept')}
                                </label>
                                <select
                                    name="department"
                                    id="department"
                                    className="form-select rounded-3 shadow-none border-secondary-subtle"
                                    value={departmentSelected}
                                    onChange={handleDepartmentChange}
                                >
                                    <option value="">{t('allDepartments')}</option>
                                    {departmentList.map((sp, idx) => (
                                        <option key={idx} value={sp}>{sp}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Step 2: Doctor */}
                            <div className="col-12 col-md-6">
                                <label htmlFor="doctor" className="form-label text-dark small fw-bold d-flex align-items-center">
                                    <i className="fa-solid fa-user-doctor me-1.5" style={{ color: '#0d9488' }}></i>
                                    {t('step2SelectDoctor')}
                                </label>
                                <select
                                    name="doctor"
                                    id="doctor"
                                    className="form-select rounded-3 shadow-none border-secondary-subtle"
                                    value={doctorSelected}
                                    onChange={handleDoctorChange}
                                    required
                                >
                                    <option value="">{t('chooseDoctorPlaceholder')}</option>
                                    {doctorList.map((doctor) => (
                                        <option key={doctor._id} value={doctor._id}>
                                            Dr. {doctor.userId.firstName} {doctor.userId.lastName} ({doctor.department})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Step 3: Date picker (mobile friendly alternative) */}
                            <div className="col-12 d-md-none">
                                <label htmlFor="appDate" className="form-label text-dark small fw-bold">
                                    {t('step3SelectDate')}
                                </label>
                                <input
                                    id="appDate"
                                    name="appDate"
                                    type="date"
                                    className="form-control rounded-3"
                                    value={formatDateForDateInput(date)}
                                    onChange={(e) => setDate(getformDate(e.target.value))}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Step 4: Available Slots Header & Pills */}
                    <div>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <div>
                                <h5 className="fw-bold text-dark mb-0 d-flex align-items-center">
                                    <AccessTimeIcon sx={{ fontSize: 20, color: '#0d9488', mr: 1 }} />
                                    {t('availableSlotsTitle')}
                                </h5>
                                <p className="text-muted small mb-0 mt-0.5">
                                    {doctorSelected ? t('availableSlotsHint') : t('pleaseSelectDoctor')}
                                </p>
                            </div>
                        </div>

                        {doctorSelected ? (
                            availableSlots.length > 0 ? (
                                <div className="d-flex flex-wrap gap-2 mt-3">
                                    {availableSlots.map((slot, index) => (
                                        <button
                                            key={index}
                                            type="button"
                                            onClick={() => slotClicked(slot)}
                                            className={styles.slotCard}
                                        >
                                            <i className="fa-regular fa-clock me-1.5 opacity-75"></i>
                                            {slot}
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <div className="alert alert-light border rounded-4 text-center py-4 mt-3">
                                    <i className="fa-regular fa-calendar-xmark fa-2x text-warning opacity-75 mb-2 d-block"></i>
                                    <span className="text-secondary fw-semibold">
                                        {t('noSlotsForDate')}
                                    </span>
                                </div>
                            )
                        ) : (
                            <div className="text-center py-4 border rounded-4 bg-white mt-3">
                                <i className="fa-solid fa-user-doctor fa-2x text-muted opacity-50 mb-2 d-block"></i>
                                <span className="text-muted small">
                                    {t('pleaseSelectDoctor')}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Booked Appointments Section */}
            {bookedAppointments.length > 0 && (
                <div className="card border-0 shadow-sm rounded-4 p-4 mt-4 bg-white">
                    <div className="mb-3">
                        <h4 className="fw-bold text-dark mb-1 d-flex align-items-center">
                            <EventAvailableIcon sx={{ fontSize: 24, color: '#0d9488', mr: 1 }} />
                            {t('bookedAppointmentsTitle')}
                        </h4>
                        <p className="text-muted small mb-0">
                            {t('bookedAppointmentsSubtitle')}
                        </p>
                    </div>
                    <AppointmentTable
                        bookedAppointments={bookedAppointments}
                        deleteBookedSlots={deleteBookedSlots}
                        doctorList={doctorList}
                        patientList={patientList}
                        availableSlots={availableSlots}
                        getAvailableSlots={getAvailableSlots}
                        getBookedSlots={getBookedSlots}
                    />
                </div>
            )}

            <ErrorDialogueBox
                open={errorDialogueBoxOpen}
                handleToClose={handleErrorDialogueClose}
                ErrorTitle="Error"
                ErrorList={errorList}
            />

            {/* Booking Confirmation Dialog */}
            <BootstrapDialog
                onClose={handleClose}
                aria-labelledby="customized-dialog-title"
                open={openDialgueBox}
            >
                <BootstrapDialogTitle id="customized-dialog-title" onClose={handleClose}>
                    {t('confirmBookingTitle')}
                </BootstrapDialogTitle>
                <DialogContent dividers>
                    <AppointmentForm
                        formName="addAppointment"
                        formOnSubmit={addAppointmentFormSubmitted}
                        appDate={formatDateForDateInput(date)}
                        appTime={clickedTimeSlot}
                        doctorList={doctorList}
                        doctorSelected={doctorSelected}
                        patientList={patientList}
                        availableSlots={availableSlots}
                    />
                </DialogContent>
            </BootstrapDialog>

            <PatientLanguageAssistantModal
                open={assistantModalOpen}
                onClose={() => setAssistantModalOpen(false)}
            />

            {/* Booking Success Message Popup */}
            <Dialog
                open={bookingSuccessModalOpen}
                onClose={() => setBookingSuccessModalOpen(false)}
                maxWidth="xs"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: 4,
                        p: 1.5,
                        textAlign: 'center'
                    }
                }}
            >
                <DialogContent sx={{ pt: 3, pb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                        <Box
                            sx={{
                                width: 72,
                                height: 72,
                                borderRadius: '50%',
                                backgroundColor: '#ecfdf5',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 4px 14px rgba(16, 185, 129, 0.2)'
                            }}
                        >
                            <CheckCircleOutlineIcon sx={{ fontSize: 48, color: '#10b981' }} />
                        </Box>
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: '#0f172a', mb: 1 }}>
                        {t('bookingSuccess') || "Booked Successfully!"}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', mb: 2.5 }}>
                        Your consultation appointment has been confirmed at Sparsha Hospitals.
                    </Typography>

                    {confirmedBookingDetails && (
                        <Box
                            sx={{
                                backgroundColor: '#f8fafc',
                                border: '1px solid #e2e8f0',
                                borderRadius: 3,
                                p: 2,
                                textAlign: 'left',
                                mb: 1
                            }}
                        >
                            {confirmedBookingDetails.doctorName && (
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                    <i className="fa-solid fa-user-doctor me-2" style={{ color: '#0d9488', width: 20 }}></i>
                                    <Typography variant="body2" sx={{ color: '#334155', fontWeight: 600 }}>
                                        {confirmedBookingDetails.doctorName}
                                    </Typography>
                                </Box>
                            )}
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <i className="fa-regular fa-calendar-check me-2" style={{ color: '#0d9488', width: 20 }}></i>
                                <Typography variant="body2" sx={{ color: '#334155' }}>
                                    <strong style={{ color: '#0f172a' }}>Date:</strong> {confirmedBookingDetails.date}
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <i className="fa-regular fa-clock me-2" style={{ color: '#0d9488', width: 20 }}></i>
                                <Typography variant="body2" sx={{ color: '#334155' }}>
                                    <strong style={{ color: '#0f172a' }}>Time Slot:</strong> {confirmedBookingDetails.time}
                                </Typography>
                            </Box>
                        </Box>
                    )}
                </DialogContent>
                <DialogActions sx={{ justifyContent: 'center', pb: 2, px: 3 }}>
                    <Button
                        variant="contained"
                        fullWidth
                        onClick={() => setBookingSuccessModalOpen(false)}
                        sx={{
                            backgroundColor: '#0d9488',
                            '&:hover': { backgroundColor: '#0f766e' },
                            py: 1.2,
                            borderRadius: 2.5,
                            fontWeight: 'bold',
                            textTransform: 'none',
                            fontSize: '0.95rem'
                        }}
                    >
                        OK, Got it!
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Booking Success Toast Notification */}
            <Snackbar
                open={bookingSuccessSnackbarOpen}
                autoHideDuration={4000}
                onClose={() => setBookingSuccessSnackbarOpen(false)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert
                    onClose={() => setBookingSuccessSnackbarOpen(false)}
                    severity="success"
                    variant="filled"
                    sx={{ width: '100%', borderRadius: 3, fontWeight: 600, boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}
                >
                    {t('bookingSuccess') || "Appointment successfully booked!"}
                </Alert>
            </Snackbar>
        </Box>
    );
}

export default PatientAppointment;
