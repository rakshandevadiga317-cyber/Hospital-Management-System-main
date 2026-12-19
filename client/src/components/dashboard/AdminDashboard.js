import styles from './Dashboard.module.css';
import React, { useState, useEffect, useContext } from 'react';
import Box from '@mui/material/Box';
import axios from "axios";
import { NavLink } from 'react-router-dom';
import moment from "moment";
import { UserContext } from '../../Context/UserContext';
import { API_BASE_URL } from '../../config/api';

export default function AdminDashboard() {
	const [doctorCount, setDoctorCount] = useState(0);
	const [patientCount, setPatientCount] = useState(0);
	const [appsTodayCount, setAppsTodayCount] = useState(0);
	const [pendingAppsTodayCount, setPendingAppsTodayCount] = useState(0);
	const [bookedAppointments, setBookedAppointments] = useState([]);
	const [doctors, setDoctor] = useState([]);
	const { currentUser } = useContext(UserContext);

	const getUserCountByRole = async (userType) => {
		try {
			const response = await axios.post(`${API_BASE_URL}/count/users`,
				{ 'userType': userType },
				{
					headers: {
						authorization: `Bearer ${localStorage.getItem("token")}`
					}
				}
			);
			let count = response.data.count;
			if (count !== undefined) {
				if (userType === "Doctor") setDoctorCount(count);
				else if (userType === "Patient") setPatientCount(count);
			}
		} catch (err) {
			console.error("Error fetching user count:", err);
		}
	};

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
			console.error("Error fetching booked slots:", err);
		}
	};

	const getDoctors = async () => {
		try {
			const response = await axios.get(`${API_BASE_URL}/doctors`);
			setDoctor(response.data || []);
		} catch (err) {
			console.error("Error fetching doctors:", err);
		}
	};

	useEffect(() => {
		getUserCountByRole("Doctor");
		getUserCountByRole("Patient");
		getAppointmentCount();
		getBookedSlots();
		getDoctors();
	}, []);

	return (
		<Box className={styles.dashboardBody}>
			<div id={styles.welcomeBanner}>
				<div className={styles.welcomeText}>
					<span className={styles.welcomeTag}>Hospital Administration</span>
					<h3>Welcome back, {currentUser?.firstName || 'Admin'}!</h3>
					<p className={styles.welcomeSubtitle}>
						SPARSHA HOSPITALS Healthcare Portal &bull; Real-time management and daily overview
					</p>
					<div className={styles.horizontalLine}></div>
					<div className={styles.welcomeStats}>
						<span><i className="fa fa-clock-o me-2"></i>{moment().format('dddd, MMMM Do YYYY')}</span>
					</div>
				</div>
			</div>

			<div className={styles.statCardGrid}>
				<div className={styles.statCard}>
					<div className={styles.dashWidget}>
						<span className={styles.dashWidgetBg1}><i className="fa fa-user-md" aria-hidden="true"></i></span>
						<div className={styles.dashWidgetInfo}>
							<h3 className={styles.dashWidgetInfoH3}>{doctorCount}</h3>
							<span className={styles.widgetTitle1}>Doctors Active</span>
						</div>
					</div>
				</div>
				<div className={styles.statCard}>
					<div className={styles.dashWidget}>
						<span className={styles.dashWidgetBg2}><i className="fa fa-users" aria-hidden="true"></i></span>
						<div className={styles.dashWidgetInfo}>
							<h3 className={styles.dashWidgetInfoH3}>{patientCount}</h3>
							<span className={styles.widgetTitle2}>Registered Patients</span>
						</div>
					</div>
				</div>
				<div className={styles.statCard}>
					<div className={styles.dashWidget}>
						<span className={styles.dashWidgetBg3}><i className="fa fa-calendar-check-o" aria-hidden="true"></i></span>
						<div className={styles.dashWidgetInfo}>
							<h3 className={styles.dashWidgetInfoH3}>{appsTodayCount}</h3>
							<span className={styles.widgetTitle3}>Appointments Today</span>
						</div>
					</div>
				</div>
				<div className={styles.statCard}>
					<div className={styles.dashWidget}>
						<span className={styles.dashWidgetBg4}><i className="fa fa-hourglass-half" aria-hidden="true"></i></span>
						<div className={styles.dashWidgetInfo}>
							<h3 className={styles.dashWidgetInfoH3}>{pendingAppsTodayCount}</h3>
							<span className={styles.widgetTitle4}>Pending Queue</span>
						</div>
					</div>
				</div>
			</div>

			<div className="row g-4 px-3">
				<div className="col-12 col-lg-8">
					<div className={styles.contentCard}>
						<div className={styles.cardHeaderCustom}>
							<div className="d-flex align-items-center">
								<i className="fa fa-calendar-alt text-primary me-2 fs-5"></i>
								<h4 className="card-title mb-0">Today's Appointments</h4>
							</div>
							<NavLink to="/appointments" className="btn btn-sm btn-outline-primary">View all</NavLink>
						</div>
						<div className="card-body p-0">
							<div className="table-responsive">
								<table className="table table-hover align-middle mb-0">
									<thead className="table-light">
										<tr>
											<th className="ps-4">Patient</th>
											<th>Assigned Doctor</th>
											<th>Timing</th>
											<th className="text-end pe-4">Status</th>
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
																<div className="fw-bold text-dark">
																	{apt?.patientId?.userId?.firstName} {apt?.patientId?.userId?.lastName}
																</div>
																<small className="text-muted">{apt?.patientId?.address || 'SPARSHA HOSPITALS Patient'}</small>
															</div>
														</div>
													</td>
													<td>
														<div className="fw-semibold text-secondary">
															Dr. {apt?.doctorId?.userId?.firstName} {apt?.doctorId?.userId?.lastName}
														</div>
														<small className="badge bg-light text-primary">{apt?.doctorId?.department || 'General'}</small>
													</td>
													<td>
														<span className="badge bg-light text-dark border">
															<i className="fa fa-clock-o me-1 text-primary"></i>
															{apt?.appointmentTime}
														</span>
													</td>
													<td className="text-end pe-4">
														<span className={apt?.completed ? "badge bg-success-subtle text-success border border-success" : "badge bg-warning-subtle text-warning border border-warning"}>
															{apt?.completed ? "Completed" : "Scheduled"}
														</span>
													</td>
												</tr>
											))
										) : (
											<tr>
												<td colSpan="4" className="text-center py-5 text-muted">
													<i className="fa fa-calendar-times-o fa-3x mb-3 text-secondary opacity-50 d-block"></i>
													<p className="mb-0 fw-semibold">No appointments scheduled for today</p>
													<small>New bookings will appear here in real time</small>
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
								<i className="fa fa-user-md text-success me-2 fs-5"></i>
								<h4 className="card-title mb-0">Medical Staff</h4>
							</div>
							<NavLink to="/doctors" className="btn btn-sm btn-outline-success">View all</NavLink>
						</div>
						<div className="card-body p-3">
							<div className={styles.doctorList}>
								{doctors && doctors.length > 0 ? (
									doctors.map((doc) => (
										<div className={styles.doctorItem} key={doc._id}>
											<div className={styles.doctorAvatar}>
												{doc.userId?.firstName?.charAt(0) || 'D'}
											</div>
											<div className="ms-3 flex-grow-1">
												<div className="fw-bold text-dark">
													Dr. {doc.userId?.firstName} {doc.userId?.lastName}
												</div>
												<div className="text-muted small">
													{doc.department || 'Specialist'}
												</div>
											</div>
											<span className="badge rounded-pill bg-success-subtle text-success border border-success small">
												Active
											</span>
										</div>
									))
								) : (
									<div className="text-center py-4 text-muted">
										<p className="mb-0">No doctors registered yet</p>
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
