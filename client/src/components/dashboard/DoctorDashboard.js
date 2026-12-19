import styles from './Dashboard.module.css';
import React, { useState, useEffect, useContext } from 'react';
import Box from '@mui/material/Box';
import { UserContext } from '../../Context/UserContext';
import { NavLink } from 'react-router-dom';
import axios from "axios";
import moment from "moment";
import { API_BASE_URL } from '../../config/api';

export default function DoctorDashboard() {
	const { currentUser } = useContext(UserContext);
	const [appsTodayCount, setAppsTodayCount] = useState(0);
	const [pendingAppsTodayCount, setPendingAppsTodayCount] = useState(0);
	const [bookedAppointments, setBookedAppointments] = useState([]);
	const [patientsTreatedCount, setPatientsTreatedCount] = useState(0);
	const [prescriptions, setPrescriptions] = useState([]);

	const getAppointmentCount = async () => {
		try {
			const response = await axios.get(`${API_BASE_URL}/count/appointments`,
				{
					headers: {
						authorization: `Bearer ${localStorage.getItem("token")}`
					}
				}
			);
			if (response?.data?.totalAppointments !== undefined) {
				setAppsTodayCount(response?.data?.totalAppointments);
			}
			if (response?.data?.pendingAppointments !== undefined) {
				setPendingAppsTodayCount(response?.data?.pendingAppointments);
			}
		} catch (err) {
			console.error("Error fetching appointment count:", err);
		}
	};

	const getPatientsTreatedCount = async () => {
		try {
			const response = await axios.get(`${API_BASE_URL}/count/patients/treated`,
				{
					headers: {
						authorization: `Bearer ${localStorage.getItem("token")}`
					}
				}
			);
			if (response?.data?.treatedPatients !== undefined) {
				setPatientsTreatedCount(response?.data?.treatedPatients);
			}
		} catch (err) {
			console.error("Error fetching treated patients count:", err);
		}
	};

	const getBookedSlots = async () => {
		try {
			let response = await axios.post(`${API_BASE_URL}/appointments`,
				{
					'isTimeSlotAvailable': false,
					'appDate': moment(new Date()).format('YYYY-MM-DD')
				},
				{
					headers: {
						authorization: `Bearer ${localStorage.getItem("token")}`
					}
				}
			);
			if (response.data.message === "success") {
				setBookedAppointments(response.data.appointments || []);
			}
		} catch (err) {
			console.error("Error fetching appointments:", err);
		}
	};

	const getPrescription = async () => {
		try {
			let response = await axios.post(`${API_BASE_URL}/prescriptions`, {},
				{
					headers: {
						authorization: `Bearer ${localStorage.getItem("token")}`
					}
				}
			);
			if (response.data.message === "success") {
				let respPrescription = response.data.prescriptions || [];
				let newResp = respPrescription.sort((a, b) => {
					if (!a.appointmentId || !b.appointmentId) return 0;
					const timeA = new Date(`${moment(new Date(a.appointmentId.appointmentDate?.slice(0, -1))).format('MM/DD/YYYY')} ${a.appointmentId.appointmentTime}`);
					const timeB = new Date(`${moment(new Date(b.appointmentId.appointmentDate?.slice(0, -1))).format('MM/DD/YYYY')} ${b.appointmentId.appointmentTime}`);
					return timeB - timeA;
				});
				setPrescriptions(newResp);
			}
		} catch (err) {
			console.error("Error fetching prescriptions:", err);
		}
	};

	useEffect(() => {
		getAppointmentCount();
		getBookedSlots();
		getPatientsTreatedCount();
		getPrescription();
	}, []);

	return (
		<Box className={styles.dashboardBody}>
			<div id={styles.welcomeBanner}>
				<div className={styles.welcomeText}>
					<span className={styles.welcomeTag}>Physician Console</span>
					<h3>Welcome, Dr. {currentUser?.firstName} {currentUser?.lastName}!</h3>
					<p className={styles.welcomeSubtitle}>
						Green Hills Medical Practice &bull; Review today's appointments and patient clinical notes
					</p>
					<div className={styles.horizontalLine}></div>
					<div className={styles.welcomeStats}>
						<span><i className="fa fa-clock-o me-2"></i>{moment().format('dddd, MMMM Do YYYY')}</span>
					</div>
				</div>
			</div>

			<div className={styles.statCardGridDoctor}>
				<div className={styles.statCard}>
					<div className={styles.dashWidget}>
						<span className={styles.dashWidgetBg2}><i className="fa fa-heartbeat" aria-hidden="true"></i></span>
						<div className={styles.dashWidgetInfo}>
							<h3 className={styles.dashWidgetInfoH3}>{patientsTreatedCount}</h3>
							<span className={styles.widgetTitle2}>Patients Treated</span>
						</div>
					</div>
				</div>
				<div className={styles.statCard}>
					<div className={styles.dashWidget}>
						<span className={styles.dashWidgetBg3}><i className="fa fa-calendar" aria-hidden="true"></i></span>
						<div className={styles.dashWidgetInfo}>
							<h3 className={styles.dashWidgetInfoH3}>{appsTodayCount}</h3>
							<span className={styles.widgetTitle3}>Appointments Today</span>
						</div>
					</div>
				</div>
				<div className={styles.statCard}>
					<div className={styles.dashWidget}>
						<span className={styles.dashWidgetBg4}><i className="fa fa-user-clock" aria-hidden="true"></i></span>
						<div className={styles.dashWidgetInfo}>
							<h3 className={styles.dashWidgetInfoH3}>{pendingAppsTodayCount}</h3>
							<span className={styles.widgetTitle4}>Pending Consults</span>
						</div>
					</div>
				</div>
			</div>

			<div className="row g-4 px-3">
				<div className="col-12 col-lg-8">
					<div className={styles.contentCard}>
						<div className={styles.cardHeaderCustom}>
							<div className="d-flex align-items-center">
								<i className="fa fa-clipboard-list text-primary me-2 fs-5"></i>
								<h4 className="card-title mb-0">Upcoming Patient Visits</h4>
							</div>
							<NavLink to="/appointments" className="btn btn-sm btn-outline-primary">View Schedule</NavLink>
						</div>
						<div className="card-body p-0">
							<div className="table-responsive">
								<table className="table table-hover align-middle mb-0">
									<thead className="table-light">
										<tr>
											<th className="ps-4">Patient Name</th>
											<th>Doctor Contact</th>
											<th>Scheduled Timing</th>
											<th className="text-end pe-4">Clinical Action</th>
										</tr>
									</thead>
									<tbody>
										{bookedAppointments && bookedAppointments.length > 0 ? (
											bookedAppointments.map((apt) => (
												<tr key={apt._id}>
													<td className="ps-4">
														<div className="d-flex align-items-center">
															<div className={styles.patientAvatar}>
																{apt?.patientId?.userId?.firstName?.charAt(0) || 'P'}
															</div>
															<div className="ms-3">
																<NavLink to={`/patient/history/${apt?.patientId?._id}`} className="fw-bold text-dark text-decoration-none">
																	{apt?.patientId?.userId?.firstName} {apt?.patientId?.userId?.lastName}
																</NavLink>
																<div className="text-muted small">{apt?.patientId?.address || 'Patient'}</div>
															</div>
														</div>
													</td>
													<td>
														<div className="fw-semibold text-secondary">
															Dr. {apt?.doctorId?.userId?.firstName} {apt?.doctorId?.userId?.lastName}
														</div>
													</td>
													<td>
														<span className="badge bg-light text-dark border">
															<i className="fa fa-clock-o me-1 text-primary"></i>
															{apt?.appointmentTime}
														</span>
													</td>
													<td className="text-end pe-4">
														<NavLink to={`/patient/history/${apt?.patientId?._id}`} className="btn btn-sm btn-success">
															Consultation <i className="fa fa-chevron-right ms-1"></i>
														</NavLink>
													</td>
												</tr>
											))
										) : (
											<tr>
												<td colSpan="4" className="text-center py-5 text-muted">
													<i className="fa fa-calendar-check-o fa-3x mb-3 text-secondary opacity-50 d-block"></i>
													<p className="mb-0 fw-semibold">No appointments scheduled for today</p>
													<small>Your consultation queue is clear</small>
												</td>
											</tr>
										)}
									</tbody>
								</table>
							</div>
						</div>
					</div>
				</div>

				<div className="col-12 col-lg-4">
					<div className={styles.contentCard}>
						<div className={styles.cardHeaderCustom}>
							<div className="d-flex align-items-center">
								<i className="fa fa-notes-medical text-success me-2 fs-5"></i>
								<h4 className="card-title mb-0">Recent Prescriptions</h4>
							</div>
							<NavLink to="/prescriptions" className="btn btn-sm btn-outline-success">All Records</NavLink>
						</div>
						<div className="card-body p-3">
							<div className={styles.doctorList}>
								{prescriptions && prescriptions.length > 0 ? (
									prescriptions.slice(0, 5).map((pre) => (
										<div className={styles.doctorItem} key={pre._id}>
											<div className={styles.prescriptionIcon}>
												<i className="fa fa-file-prescription"></i>
											</div>
											<div className="ms-3 flex-grow-1">
												<div className="fw-bold text-dark">
													{pre.appointmentId?.patientId?.userId?.firstName} {pre.appointmentId?.patientId?.userId?.lastName}
												</div>
												<div className="text-muted small text-truncate" style={{ maxWidth: '180px' }}>
													{pre.remarks || 'Routine checkup completed'}
												</div>
											</div>
										</div>
									))
								) : (
									<div className="text-center py-4 text-muted">
										<p className="mb-0">No past prescriptions yet</p>
									</div>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</Box>
	);
}
