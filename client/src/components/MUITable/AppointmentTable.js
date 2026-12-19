import * as React from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Tooltip from '@mui/material/Tooltip';
import axios from "axios";
import moment from "moment";
import ConfirmDeleteDialogue from '../MUIDialogueBox/ConfirmDeleteDialogue';
import { BootstrapDialog, BootstrapDialogTitle } from "../MUIDialogueBox/BoostrapDialogueBox";
import DialogContent from '@mui/material/DialogContent';
import AppointmentForm from '../Forms/AppointmentForm';
import { useLanguage } from '../../Context/LanguageContext';
import { API_BASE_URL } from '../../config/api';

function createData(patientName, doctorName, appointmentDate, appointmentTime, actionsID) {
    return { patientName, doctorName, appointmentDate, appointmentTime, actionsID };
}

export default function AppointmentTable({ bookedAppointments, deleteBookedSlots, doctorList, patientList, availableSlots, getAvailableSlots, getBookedSlots }) {
    const { t } = useLanguage();
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(10);

    const [openConfirmDeleteDialogue, setOpenConfirmDeleteDialogue] = React.useState(false);
    const [openEditFormDialogue, setOpenEditFormDialogue] = React.useState(false);

    const [doctorId, setDoctorId] = React.useState("");
    const [patientId, setPatientId] = React.useState("");
    const [appointmentDate, setAppointmentDate] = React.useState("");
    const [appointmentTime, setAppointmentTime] = React.useState("");
    const [appointmentId, setAppointmentId] = React.useState("");
    const [appIDToDelete, setAppIDToDelete] = React.useState("");

    const columns = [
        { id: 'patientName', label: t('patientName'), minWidth: 170 },
        { id: 'doctorName', label: t('doctorName'), minWidth: 150 },
        { id: 'appointmentDate', label: t('consultationDate'), minWidth: 150 },
        { id: 'appointmentTime', label: t('consultationTime'), minWidth: 130 },
        { id: 'actionsID', label: t('actions'), minWidth: 100 },
    ];

    const handleDeleteDialogueOpen = () => {
        setOpenConfirmDeleteDialogue(true);
    };

    const handleDeleteDialogueClose = () => {
        setOpenConfirmDeleteDialogue(false);
    };

    const handleEditFormOpen = () => {
        setOpenEditFormDialogue(true);
    };

    const handleEditFormClose = () => {
        setOpenEditFormDialogue(false);
    };

    const updateAppointmentFormSubmitted = async (event) => {
        event.preventDefault();
        const form = document.forms.updateAppointment;
        let appId = form.id.value;
        let reqObj = {
            "appDate": form.appDate.value,
            "appTime": form.appTime.value,
            "doctorId": form.doctor.value,
            "patientId": form.patient.value
        };
        await axios.put(`${API_BASE_URL}/appointments/${appId}`,
            reqObj,
            {
                headers: {
                    authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }
        );

        getAvailableSlots();
        getBookedSlots();
        handleEditFormClose();
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(+event.target.value);
        setPage(0);
    };

    const formatDateForDateInput = (dateOfJoining) => {
        if (!dateOfJoining) return '';
        return moment(new Date(dateOfJoining.slice(0, -1))).format('YYYY-MM-DD');
    };

    const setFormProperties = async (appID) => {
        const response = await axios.get(`${API_BASE_URL}/appointments/${appID}`, {
            headers: {
                authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        let app = response.data.appointment;
        setDoctorId(app.doctorId);
        setPatientId(app.patientId);
        setAppointmentDate(formatDateForDateInput(app.appointmentDate));
        setAppointmentTime(app.appointmentTime);
        setAppointmentId(app._id);
    };

    let rows = (bookedAppointments || []).map((apt) => {
        const patientFirst = apt?.patientId?.userId?.firstName || '';
        const patientLast = apt?.patientId?.userId?.lastName || '';
        const doctorFirst = apt?.doctorId?.userId?.firstName || '';
        const doctorLast = apt?.doctorId?.userId?.lastName || '';

        return createData(
            `${patientFirst} ${patientLast}`.trim() || 'Patient',
            `Dr. ${doctorFirst} ${doctorLast}`.trim(),
            formatDateForDateInput(apt.appointmentDate),
            apt.appointmentTime,
            apt._id
        );
    });

    return (
        <Paper sx={{ width: '100%', overflow: 'hidden', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)" }}>
            <TableContainer sx={{ maxHeight: 440 }}>
                <Table stickyHeader aria-label="appointments table">
                    <TableHead>
                        <TableRow>
                            {columns.map((column) => (
                                <TableCell
                                    key={column.id}
                                    align={column.align}
                                    sx={{
                                        minWidth: column.minWidth,
                                        fontWeight: 700,
                                        color: '#334155',
                                        backgroundColor: '#f8fafc',
                                        fontSize: '0.875rem'
                                    }}
                                >
                                    {column.label}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows
                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            .map((row, idx) => {
                                return (
                                    <TableRow hover role="checkbox" tabIndex={-1} key={idx} sx={{ '&:hover': { backgroundColor: '#f8fafc' } }}>
                                        {columns.map((column) => {
                                            const value = row[column.id];
                                            if (column.id === 'actionsID') {
                                                return (
                                                    <TableCell key={column.id} align={column.align}>
                                                        <Tooltip title="Edit Time" placement="top" arrow>
                                                            <button
                                                                type="button"
                                                                className="btn btn-sm btn-light text-primary me-2 border-0"
                                                                onClick={() => {
                                                                    handleEditFormOpen();
                                                                    setFormProperties(value);
                                                                }}
                                                            >
                                                                <EditIcon sx={{ fontSize: 18 }} />
                                                            </button>
                                                        </Tooltip>
                                                        <Tooltip title="Cancel Appointment" placement="top" arrow>
                                                            <button
                                                                type="button"
                                                                className="btn btn-sm btn-light text-danger border-0"
                                                                onClick={() => {
                                                                    setAppIDToDelete(value);
                                                                    handleDeleteDialogueOpen();
                                                                }}
                                                            >
                                                                <DeleteIcon sx={{ fontSize: 18 }} />
                                                            </button>
                                                        </Tooltip>
                                                    </TableCell>
                                                );
                                            } else if (column.id === 'appointmentTime') {
                                                return (
                                                    <TableCell key={column.id} align={column.align}>
                                                        <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1.5 rounded-pill" style={{ backgroundColor: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0' }}>
                                                            <i className="fa-regular fa-clock me-1"></i> {value}
                                                        </span>
                                                    </TableCell>
                                                );
                                            } else {
                                                return (
                                                    <TableCell key={column.id} align={column.align} sx={{ fontSize: '0.9rem', color: '#1e293b', fontWeight: column.id === 'doctorName' ? 600 : 500 }}>
                                                        {value}
                                                    </TableCell>
                                                );
                                            }
                                        })}
                                    </TableRow>
                                );
                            })}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={rows.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />

            <ConfirmDeleteDialogue
                open={openConfirmDeleteDialogue}
                handleToClose={handleDeleteDialogueClose}
                dialogueTitle={t('cancelAction')}
                dialogueItemName="Appointment"
                deleteFunction={() => {
                    deleteBookedSlots(appIDToDelete);
                    handleDeleteDialogueClose();
                }}
            />

            <BootstrapDialog
                onClose={handleEditFormClose}
                aria-labelledby="customized-dialog-title"
                open={openEditFormDialogue}
            >
                <BootstrapDialogTitle id="customized-dialog-title" onClose={handleEditFormClose}>
                    {t('confirmBookingTitle')}
                </BootstrapDialogTitle>
                <DialogContent dividers>
                    <AppointmentForm
                        formName="updateAppointment"
                        formOnSubmit={updateAppointmentFormSubmitted}
                        appDate={appointmentDate}
                        appTime={appointmentTime}
                        doctorList={doctorList}
                        doctorSelected={doctorId}
                        patientList={patientList}
                        patientSelected={patientId}
                        availableSlots={availableSlots}
                        appointmentId={appointmentId}
                    />
                </DialogContent>
            </BootstrapDialog>
        </Paper>
    );
}