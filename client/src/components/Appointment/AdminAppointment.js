import React, { useContext, useEffect, useState } from 'react';
import styles from './Appointment.module.css';
import { useNavigate } from "react-router-dom";
import ErrorDialogueBox from '../MUIDialogueBox/ErrorDialogueBox';
import { UserContext } from '../../Context/UserContext'
import Box from '@mui/material/Box';
// import DatePicker from '../Datepicker/DatePicker';
import dayjs from 'dayjs';
// import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { StaticDatePicker } from '@mui/x-date-pickers/StaticDatePicker';
// import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
// import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import MyCalendar from '../Datepicker/MyCalendar';
import moment from "moment"
import axios from "axios";
import { BootstrapDialog, BootstrapDialogTitle } from "../MUIDialogueBox/BoostrapDialogueBox"
import DialogContent from '@mui/material/DialogContent';
import AppointmentForm from '../Forms/AppointmentForm'
import AppointmentTable from '../MUITable/AppointmentTable'
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { API_BASE_URL } from '../../config/api';

function AdminAppointment() {
    const navigate = useNavigate();

    //this tells you which slot was clicked among the "available slots"
    const [clickedTimeSlot, setClickedTimeSlot] = useState('');

    // const [dateClicked,setDateClicked] = useState(dayjs());
    const [date, setDate] = useState(new Date());
    const [availableSlots, setAvailableSlots] = useState([])
    const [bookedSlots, setBookedSlots] = useState([])
    const [bookedAppointments, setBookedAppointments] = useState([])


    const [departmentList, setDepartmentList] = useState([]);
    const [doctorList, setDoctorList] = useState([]);
    const [patientList, setPatientList] = useState([]);


    const [departmentSelected, setDepartmentSelected] = useState("");
    const [doctorSelected, setDoctorSelected] = useState("");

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
        setErrorDialogueBoxOpen(true)
    };
    const handleErrorDialogueClose = () => {
        setErrorList([]);
        setErrorDialogueBoxOpen(false)
    };

    const [openDialgueBox, setOpenDialgueBox] = React.useState(false);
    const [bookingSuccessModalOpen, setBookingSuccessModalOpen] = useState(false);
    const [bookingSuccessSnackbarOpen, setBookingSuccessSnackbarOpen] = useState(false);
    const [confirmedBookingDetails, setConfirmedBookingDetails] = useState(null);

    //fhandler function for bootstrap dialogue box 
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
        const patientIdValue = form.patient && form.patient.value;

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
        const parts = mydate.split('-');
        const d = new Date(+parts[0], parts[1] - 1, +parts[2], 12);
        return d;
    }

    const formatDateForDateInput = (dateOfJoining) => {
        dateOfJoining = moment(new Date(dateOfJoining)).format('YYYY-MM-DD');
        // console.log("dateOfJoining",dateOfJoining);
        return dateOfJoining;
    }

    const slotClicked = (slot) => {
        // console.log(slot)
        setClickedTimeSlot(slot)
        handleClickOpen()
    }

    const getAvailableSlots = async () => {
        // let newSlotList = availableSlots;
        // newSlotList[newSlotList.length] = "hello"
        // setAvailableSlots(newSlotList);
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
            if (response.data.message == "success") {
                // getAvailableSlot();
                // window.alert("success add")
                // setAvailableSlot(response.data.appointments)
                let aptms = response.data.appointments;

                let slots = aptms.map(apt =>
                    apt.appointmentTime
                )
                slots.sort((a, b) => {
                    const timeA = new Date(`01/01/2000 ${a}`);
                    const timeB = new Date(`01/01/2000 ${b}`);
                    return timeA - timeB;
                });

                setAvailableSlots(slots);
            }
            else {
                // window.alert("error add")
            }
        }
        else {
            setAvailableSlots([]);
        }

    }

    const getBookedSlots = async () => {
        // let newSlotList = availableSlots;
        // newSlotList[newSlotList.length] = "hello"
        // setAvailableSlots(newSlotList);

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
        if (response.data.message == "success") {
            // getAvailableSlot();
            // window.alert("success add")
            // setAvailableSlot(response.data.appointments)
            let aptms = response.data.appointments;
            console.log("aptms", aptms);
            let sortedAptms = aptms.sort((a, b) => {
                const timeA = new Date(`01/01/2000 ${a['appointmentTime']}`);
                const timeB = new Date(`01/01/2000 ${b["appointmentTime"]}`);
                return timeA - timeB;
            });
            setBookedAppointments(sortedAptms);
            console.log(aptms)
            let slots = aptms.map(apt =>
                apt.appointmentTime
            )
            slots.sort((a, b) => {
                const timeA = new Date(`01/01/2000 ${a}`);
                const timeB = new Date(`01/01/2000 ${b}`);
                return timeA - timeB;
            });

            setBookedSlots(slots);
        }
    }

    const deleteBookedSlots = async (appId) => {
        console.log("delete slot with id", appId);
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
        if (response.data.message == "success") {
            // getAvailableSlot();
            // window.alert("success add")
            getAvailableSlots();
            getBookedSlots();
        }
    }

    const getDoctorList = async () => {
        let response = await axios.get(`${API_BASE_URL}/doctors`,
            {
                headers: {
                    authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }
        );
        let doctors = response.data;
        if (doctors.length > 0) {
            // getAvailableSlot();
            // window.alert("success add")
            // setAvailableSlot(response.data.appointments)
            // console.log("++++",doctors);
            // doctors.sort(function(a, b){
            //     return a.zzz - b.id;
            // });
            if (!departmentSelected) {
                setDoctorList(doctors);
            }
            else {
                // setDoctorList([]);
                let filterdDocs = doctors.filter((doc) => {
                    return doc.department == departmentSelected;
                })
                setDoctorList(filterdDocs);
            }

        }
        else {
            // window.alert("error add")
        }

    }

    const getDepartmentList = async () => {
        let response = await axios.get(`${API_BASE_URL}/departments`,
            {
                headers: {
                    authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }
        );
        let departments = response.data.departments;
        if (departments.length > 0) {

            setDepartmentList(departments);
        }
        else {
            // window.alert("error add")
        }

    }

    const getPatients = async () => {
        const response = await axios.get(`${API_BASE_URL}/patients`);
        setPatientList(response.data);
    };

    useEffect(() => {
        getDepartmentList()
        getDoctorList()
        getAvailableSlots()
        getBookedSlots()
        getPatients()

    }, [date, departmentSelected, doctorSelected])

    const handleCreateSlotSubmit = async (event) => {
        event.preventDefault();
        const form = document.forms.createSlotForm;
        let timeSlots = Array.from(form.querySelectorAll('input[type="checkbox"]:checked'))
            .map(input => input.value);
        if (!(timeSlots.length > 0)) {
            setErrorList(["Please choose a time slot"])
            handleErrorDialogueOpen();
        }
        else {
            // console.log(slot);
            try {
                let response = await axios.post(`${API_BASE_URL}/appointments/add`,
                    {
                        'appDate': getformDate(form.appDate.value),
                        'timeSlots': timeSlots,
                        'doctorID': form.doctor.value
                    },
                    {
                        headers: {
                            authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );
                if (response.data.message == "success") {
                    // getAvailableSlot();
                    // window.alert("success add")
                    getAvailableSlots();
                    getBookedSlots();
                }
            }
            catch (error) {
                // window.alert("error add")
                // error.response.data.errors
                setErrorList(error.response.data.errors)
                handleErrorDialogueOpen();
            }


            form.querySelectorAll('input[type="checkbox"]').forEach(input => input.checked = false);

        }
    }


    return (
        <Box id={styles.appointmentMain} component="main" sx={{ flexGrow: 1, p: 3 }}>
            <div>
                <h3 className={styles.pageTitle}> Appointments</h3>
            </div>

            <div id={styles.slotGrid}>
                <div id={styles.calendarDiv}>
                    <MyCalendar date={date} setDate={setDate} />
                </div>
                <div id={styles.slotCreationDiv}>
                    <form name='createSlotForm' id="createSlotForm" onSubmit={handleCreateSlotSubmit} >
                        <h4>Choose Doctor and Date</h4>
                        <div className='my-4 row'>
                            <div className='col-12'>
                                <label for="department" className="col-sm-3 col-form-label ">Department: </label>
                                <select name="department" id="department" class="col-form-select col-sm-7" aria-label="Default select example" onChange={handleDepartmentChange}>
                                    <option selected value=''>All</option>
                                    {
                                        departmentList.map(sp => {
                                            return <option value={sp}>{sp}</option>
                                        })
                                    }
                                </select>
                            </div>


                        </div>
                        <div className='my-4 row'>

                            <div className='col-12'>
                                <label for="doctor" className="col-sm-3 col-form-label ">Doctor: </label>
                                <select name="doctor" id="doctor" class="col-form-select col-sm-7" aria-label="Default select example" required
                                    onChange={handleDoctorChange}
                                >
                                    <option value=''>Choose Doctor</option>
                                    {
                                        doctorList.map(doctor => {
                                            if (doctorSelected == doctor._id) {
                                                return <option value={doctor._id} selected>{doctor.userId.firstName} {doctor.userId.lastName}</option>
                                            }
                                            else {
                                                return <option value={doctor._id} >{doctor.userId.firstName} {doctor.userId.lastName}</option>
                                            }

                                        })
                                    }
                                </select>
                            </div>

                        </div>
                        <div className='my-4 row'>
                            <div className="col-12">
                                <label for="appDate" className="col-sm-3 col-form-label ">Date: </label>
                                <input id="appDate" name="appDate" type="date" className="col-form-control col-sm-7"
                                    value={formatDateForDateInput(date)}
                                    onChange={(e) => setDate(getformDate(e.target.value))}
                                />
                            </div>

                        </div>
                        <h4>Create Slots</h4>
                        <div className='my-4 row'>
                            {/* <div className="col-12"> */}
                            <label for="appTime" className="col-sm-3 col-form-label ">Time slots: </label>
                            {/* <select name="appTime" id="appTime" class="col-form-select col-sm-6" aria-label="Default select example" required>
                                    <option selected value=''>Click to select slot</option>
                                    <option value="9:00 AM">9 AM</option>
                                    <option value="9:30 AM">9:30 AM</option>
                                    <option value="10:00 AM">10 AM</option>
                                    <option value="10:30 AM">10:30 AM</option>
                                    <option value="11:00 AM">11 AM</option>
                                    <option value="11:30 AM">11:30 AM</option>
                                    <option value="12:00 PM">12 PM</option>
                                    <option value="12:30 PM">12:30 PM</option>
                                    <option value="1:00 PM">1:00 PM</option>
                                    <option value="1:30 PM">1:30 PM</option>
                                    <option value="2:00 PM">2:00 PM</option>
                                    <option value="2:30 PM">2:30 PM</option>
                                </select> */}
                            <span className='col-sm-9'>
                                {["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM"].map((slot) => {
                                    if (!(availableSlots.includes(slot)) && !(bookedSlots.includes(slot))) {
                                        return (
                                            <div class="form-check form-check-inline px-3 py-1">
                                                <input class="form-check-input" type="checkbox" id={slot} value={slot} />
                                                <label class="form-check-label" for={slot}>{slot}</label>
                                            </div>
                                        )
                                    }

                                })}
                            </span>
                            {/* </div> */}
                        </div>

                        <input type='submit' className='btn btn-primary float-right btn-rounded py-2 px-4' value='Create' />
                    </form>

                </div>

            </div>
            {availableSlots.length > 0 ? <div className={styles.availableSlotsHeader}> <h4 className="mt-5">Available Slots</h4> <p>Click a slot to book appointments</p></div> : <div></div>}

            <div className='d-flex flex-wrap'>
                {
                    availableSlots.map(slot => {
                        return <div onClick={() => slotClicked(slot)} className={styles.slotCard}>{slot}</div>
                    })
                }
            </div>


            {bookedAppointments.length > 0 ?
                <div className={styles.availableSlotsHeader}>
                    <h4 className="mt-5">
                        Booked Appointments
                    </h4>
                    <AppointmentTable
                        bookedAppointments={bookedAppointments}
                        deleteBookedSlots={deleteBookedSlots}
                        doctorList={doctorList}
                        patientList={patientList}
                        availableSlots={availableSlots}
                        getAvailableSlots={getAvailableSlots}
                        getBookedSlots={getBookedSlots}
                    />
                </div> : <div></div>}




            <ErrorDialogueBox
                open={errorDialogueBoxOpen}
                handleToClose={handleErrorDialogueClose}
                ErrorTitle="Error"
                ErrorList={errorList}
            />
            <BootstrapDialog
                onClose={handleClose}
                aria-labelledby="customized-dialog-title"
                open={openDialgueBox}
            >
                <BootstrapDialogTitle id="customized-dialog-title" onClose={handleClose}>
                    Book Appointment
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
                        availableSlots={availableSlots} />
                </DialogContent>
            </BootstrapDialog>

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
                        Booked Successfully!
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', mb: 2.5 }}>
                        The consultation appointment has been confirmed.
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
                    Appointment successfully booked!
                </Alert>
            </Snackbar>
        </Box>
    );
}

export default AdminAppointment;
