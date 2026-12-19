import React, { useContext, useState } from 'react';
import { UserContext } from '../../Context/UserContext';
import { useLanguage } from '../../Context/LanguageContext';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import axios from "axios";
import moment from "moment";
import Button from '@mui/material/Button';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import DownloadIcon from '@mui/icons-material/Download';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import StopIcon from '@mui/icons-material/Stop';
import MedicationIcon from '@mui/icons-material/Medication';
import { API_BASE_URL } from '../../config/api';

function createData(patientName, doctorName, appointmentDate, appointmentTime, prescribedMed, remarks, rawRemarks, actionsID, paid) {
    return { patientName, doctorName, appointmentDate, appointmentTime, prescribedMed, remarks, rawRemarks, actionsID, paid };
}

export default function PrescriptionTable({ prescriptionList }) {
    const { currentUser } = useContext(UserContext);
    const { t, language, speakText, stopSpeaking } = useLanguage();
    const [speakingId, setSpeakingId] = useState(null);

    const isPatient = currentUser?.userType === "Patient";

    let columns = [
        { id: 'patientName', label: t('patientName'), minWidth: 150 },
        { id: 'doctorName', label: t('doctorName'), minWidth: 150 },
        { id: 'appointmentDate', label: t('consultationDate'), minWidth: 120 },
        { id: 'appointmentTime', label: t('consultationTime'), minWidth: 100 },
        { id: 'prescribedMed', label: t('prescribedMedicines'), minWidth: 260 },
        { id: 'remarks', label: t('physicianRemarks'), minWidth: 200 },
    ];

    if (isPatient) {
        columns.push({ id: 'actionsID', label: t('paymentStatus'), minWidth: 140 });
    }

    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(10);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(+event.target.value);
        setPage(0);
    };

    const formatDateForDateInput = (dateVal) => {
        if (!dateVal) return 'N/A';
        try {
            return moment(new Date(dateVal)).format('MMM DD, YYYY');
        } catch {
            return String(dateVal);
        }
    };

    const handleSpeech = (text, id) => {
        if (speakingId === id) {
            stopSpeaking();
            setSpeakingId(null);
        } else {
            setSpeakingId(id);
            speakText(text, language);
            setTimeout(() => setSpeakingId(null), 6000);
        }
    };

    const formatPrescription = (prescribedMed) => {
        if (!prescribedMed || !Array.isArray(prescribedMed) || prescribedMed.length === 0) {
            return <span className="text-muted small fst-italic">{t('noMedicationsPrescribed')}</span>;
        }

        return (
            <div className="d-flex flex-column gap-2 py-1">
                {prescribedMed.map((pre, idx) => {
                    const medName = pre?.medicineId?.name || (typeof pre?.medicineId === 'string' ? pre.medicineId : 'Medicine');
                    return (
                        <div key={pre._id || idx} className="p-2 rounded-3 bg-white border shadow-xs" style={{ minWidth: '220px' }}>
                            <div className="fw-bold text-dark small d-flex align-items-center">
                                <MedicationIcon sx={{ fontSize: 16, color: '#0d9488', mr: 1 }} />
                                {medName}
                            </div>
                            <div className="d-flex gap-2 mt-1">
                                <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-200 small" style={{ backgroundColor: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0' }}>
                                    {t('quantity')}: {pre?.qty || 1}
                                </span>
                                <span className="badge bg-sky-50 text-sky-700 border border-sky-200 small" style={{ backgroundColor: '#f0f9ff', color: '#0369a1', border: '1px solid #bae6fd' }}>
                                    {t('dosage')}: {pre?.dosage || 'As directed'}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    };

    const handlePayment = async (value) => {
        const apiSetQrcode = `${API_BASE_URL}/api/paypal/payment`;
        try {
            const response = await fetch(apiSetQrcode, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify({ value }),
            });
            if (response.ok) {
                const json = await response.json();
                if (json.link) window.location.assign(json.link);
            }
        } catch (err) {
            console.error("Payment error:", err);
        }
    };

    const handleDownloadReceipt = async (value) => {
        try {
            const resp = await axios.get(`${API_BASE_URL}/prescription/invoice/${value}`, {
                responseType: 'blob',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem("token")}`
                }
            });
            const downloadUrl = window.URL.createObjectURL(resp.data);
            window.open(downloadUrl, '_blank');
            setTimeout(() => window.URL.revokeObjectURL(downloadUrl), 1000);
        } catch (err) {
            console.error("Download invoice error:", err);
        }
    };

    const rows = (prescriptionList || []).map((pre, index) => {
        const pFirstName = pre?.appointmentId?.patientId?.userId?.firstName || '';
        const pLastName = pre?.appointmentId?.patientId?.userId?.lastName || '';
        const patientName = `${pFirstName} ${pLastName}`.trim() || 'Patient';

        const dFirstName = pre?.appointmentId?.doctorId?.userId?.firstName || '';
        const dLastName = pre?.appointmentId?.doctorId?.userId?.lastName || '';
        const doctorName = dFirstName ? `Dr. ${dFirstName} ${dLastName}`.trim() : 'Doctor';

        const appDate = formatDateForDateInput(pre?.appointmentId?.appointmentDate);
        const appTime = pre?.appointmentId?.appointmentTime || 'N/A';
        const meds = formatPrescription(pre?.prescribedMed);
        const rawRemarksText = pre?.remarks || t('noRemarks');

        const remarks = (
            <div className="d-flex align-items-start justify-content-between gap-2">
                <span className="small text-dark">{rawRemarksText}</span>
                <button
                    type="button"
                    onClick={() => handleSpeech(`${t('physicianRemarks')}: ${rawRemarksText}`, `rem-${index}`)}
                    className="btn btn-sm btn-light border p-1 rounded-circle"
                    title={t('listenAudio')}
                    style={{ minWidth: 26, height: 26 }}
                >
                    {speakingId === `rem-${index}` ? (
                        <StopIcon sx={{ fontSize: 14, color: '#ef4444' }} />
                    ) : (
                        <VolumeUpIcon sx={{ fontSize: 14, color: '#0d9488' }} />
                    )}
                </button>
            </div>
        );

        return createData(
            patientName,
            doctorName,
            appDate,
            appTime,
            meds,
            remarks,
            rawRemarksText,
            pre?._id,
            pre?.paid || false
        );
    });

    if (rows.length === 0) {
        return (
            <div className="card shadow-sm border-0 rounded-4 mt-3 p-5 text-center bg-white">
                <div className="mb-3">
                    <i className="fa-solid fa-receipt fa-3x text-muted opacity-50"></i>
                </div>
                <h5 className="fw-bold text-dark">{t('noPrescriptionsFound')}</h5>
                <p className="text-muted small mb-0">
                    {t('noMedicalHistoryDesc')}
                </p>
            </div>
        );
    }

    return (
        <Paper className="card border-0 rounded-4 shadow-sm overflow-hidden mt-3">
            <TableContainer>
                <Table stickyHeader aria-label="prescriptions table">
                    <TableHead>
                        <TableRow>
                            {columns.map((column) => (
                                <TableCell
                                    key={column.id}
                                    align={column.align}
                                    sx={{
                                        minWidth: column.minWidth,
                                        fontWeight: "700",
                                        backgroundColor: "#f8fafc",
                                        color: "#334155",
                                        fontSize: '0.85rem'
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
                                    <TableRow hover role="checkbox" tabIndex={-1} key={row.actionsID || idx} sx={{ '&:hover': { backgroundColor: '#f8fafc' } }}>
                                        {columns.map((column) => {
                                            const value = row[column.id];
                                            if (column.id === 'actionsID' && isPatient) {
                                                return (
                                                    <TableCell key={column.id} align={column.align}>
                                                        {!row.paid ? (
                                                            <Button
                                                                variant="contained"
                                                                size="small"
                                                                startIcon={<AttachMoneyIcon />}
                                                                onClick={() => handlePayment(value)}
                                                                sx={{
                                                                    textTransform: 'none',
                                                                    borderRadius: '10px',
                                                                    backgroundColor: '#0d9488',
                                                                    fontWeight: 700,
                                                                    '&:hover': { backgroundColor: '#0f766e' }
                                                                }}
                                                            >
                                                                {t('payWithCard')}
                                                            </Button>
                                                        ) : (
                                                            <Button
                                                                variant="outlined"
                                                                size="small"
                                                                startIcon={<DownloadIcon />}
                                                                onClick={() => handleDownloadReceipt(value)}
                                                                sx={{
                                                                    textTransform: 'none',
                                                                    borderRadius: '10px',
                                                                    color: '#059669',
                                                                    borderColor: '#a7f3d0',
                                                                    backgroundColor: '#ecfdf5',
                                                                    fontWeight: 700,
                                                                    '&:hover': { backgroundColor: '#d1fae5', borderColor: '#059669' }
                                                                }}
                                                            >
                                                                {t('viewInvoiceBtn')}
                                                            </Button>
                                                        )}
                                                    </TableCell>
                                                );
                                            } else {
                                                return (
                                                    <TableCell key={column.id} align={column.align} className="align-middle">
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
                rowsPerPageOptions={[5, 10, 25, 50]}
                component="div"
                count={rows.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />
        </Paper>
    );
}