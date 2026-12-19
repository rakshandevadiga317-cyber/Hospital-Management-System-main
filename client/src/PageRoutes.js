import { Routes, Route, Navigate } from 'react-router-dom';
import React, { useContext } from 'react';

import LoginPage from './components/Login/Login';
import PatientLogin from './components/Login/PatientLogin';
import DoctorLogin from './components/Login/DoctorLogin';
import AdminLogin from './components/Login/AdminLogin';
import SignupPage from './components/SignUp/SignupPage';

import Dashboard from './components/dashboard/Dashboard';
import AdminDashboard from './components/dashboard/AdminDashboard';
import DoctorDashboard from './components/dashboard/DoctorDashboard';
import PatientDashboard from './components/dashboard/PatientDashboard';

import AddUser from './components/User/AddUser3';
import UserList from "./components/User/UserList3";
import EditUser from "./components/User/EditUser3";
import User from './components/User/User';

import AddPatient from './components/Patient/AddPatient';
import PatientList from "./components/Patient/PatientList";
import EditPatient from "./components/Patient/EditPatient";
import Patient from './components/Patient/Patient';

import AddDoctor from './components/Doctor/AddDoctor';
import DoctorList from "./components/Doctor/DoctorList";
import EditDoctor from "./components/Doctor/EditDoctor";
import Doctor from './components/Doctor/Doctor';

import AddMedicine from './components/Medicine/AddMedicine';
import MedicineList from "./components/Medicine/MedicineList";
import EditMedicine from "./components/Medicine/EditMedicine";
import Medicine from './components/Medicine/Medicine';

import PrescriptionList from "./components/Prescription/PrescriptionList";
import Prescription from './components/Prescription/Prescription';
import Success from './components/Prescription/Success';
import Cancel from './components/Prescription/Cancel';

import AdminAppointment from './components/Appointment/AdminAppointment';
import PatientAppointment from './components/Appointment/PatientAppointment';
import DoctorAppointment from './components/Appointment/DoctorAppointment';

import DoctorProfile from './components/Profile/DoctorProfile';
import PatientProfile from './components/Profile/PatientProfile';
import AdminProfile from './components/Profile/AdminProfile';
import PatientHistory from './components/Patient/PatientHistory';
import HospitalHome from './components/Home/HospitalHome';

import { UserContext } from './Context/UserContext';

const NotFound = () => (
    <div className="text-center mt-5 p-5">
        <h2 className="text-danger fw-bold">404 - Page Not Found</h2>
        <p className="text-muted">The requested page does not exist or has been moved.</p>
    </div>
);

function ProtectedAdminRoute({ children }) {
    const { currentUser } = useContext(UserContext);
    const activeUser = currentUser?.userType ? currentUser : (() => {
        try { return JSON.parse(localStorage.getItem("currentUser") || "{}"); } catch { return {}; }
    })();
    if (activeUser && activeUser.userType === "Admin") {
        return children;
    }
    return <Navigate to="/" replace />;
}

function ProtectedStaffRoute({ children }) {
    const { currentUser } = useContext(UserContext);
    const activeUser = currentUser?.userType ? currentUser : (() => {
        try { return JSON.parse(localStorage.getItem("currentUser") || "{}"); } catch { return {}; }
    })();
    if (activeUser && (activeUser.userType === "Admin" || activeUser.userType === "Doctor")) {
        return children;
    }
    return <Navigate to="/" replace />;
}

export default function PageRoutes() {
    const { currentUser } = useContext(UserContext);
    const activeUser = currentUser?.userType ? currentUser : (() => {
        try { return JSON.parse(localStorage.getItem("currentUser") || "{}"); } catch { return {}; }
    })();

    const isAuthenticated = Boolean(activeUser && activeUser.userType);

    return (
        <Routes>
            {/* Always accessible hospital landing page */}
            <Route path='/home' element={<HospitalHome />} />

            {/* If visitor is unauthenticated, visiting '/' lands on HospitalHome */}
            {!isAuthenticated && (
                <Route path='/' element={<HospitalHome />} />
            )}

            {/* Authenticated user portal layout */}
            <Route path='/' element={<Dashboard />}>
                <Route
                    index
                    element={
                        activeUser?.userType === "Admin" ? (
                            <AdminDashboard />
                        ) : activeUser?.userType === "Doctor" ? (
                            <DoctorDashboard />
                        ) : activeUser?.userType === "Patient" ? (
                            <PatientDashboard />
                        ) : (
                            <Navigate to="/home" replace />
                        )
                    }
                />

                <Route path='users' element={<ProtectedAdminRoute><User /></ProtectedAdminRoute>}>
                    <Route index element={<UserList />} />
                    <Route path='add' element={<AddUser />} />
                    <Route path="edit/:id" element={<EditUser />} />
                </Route>

                <Route path='patients' element={<ProtectedAdminRoute><Patient /></ProtectedAdminRoute>}>
                    <Route index element={<PatientList />} />
                    <Route path='add' element={<AddPatient />} />
                    <Route path="edit/:id" element={<EditPatient />} />
                </Route>

                <Route path='doctors' element={<ProtectedAdminRoute><Doctor /></ProtectedAdminRoute>}>
                    <Route index element={<DoctorList />} />
                    <Route path='add' element={<AddDoctor />} />
                    <Route path="edit/:id" element={<EditDoctor />} />
                </Route>

                <Route path='medicines' element={<Medicine />}>
                    <Route index element={<ProtectedStaffRoute><MedicineList /></ProtectedStaffRoute>} />
                    <Route path='add' element={<ProtectedAdminRoute><AddMedicine /></ProtectedAdminRoute>} />
                    <Route path="edit/:id" element={<ProtectedAdminRoute><EditMedicine /></ProtectedAdminRoute>} />
                </Route>

                <Route path='prescriptions' element={<Prescription />}>
                    <Route index element={<PrescriptionList />} />
                    <Route path="success" element={<Success />} />
                    <Route path="cancel" element={<Cancel />} />
                </Route>

                <Route path='patient/history/:id' element={<ProtectedStaffRoute><PatientHistory /></ProtectedStaffRoute>} />

                <Route
                    path='appointments'
                    element={
                        currentUser?.userType === "Admin" ? (
                            <AdminAppointment />
                        ) : currentUser?.userType === "Doctor" ? (
                            <DoctorAppointment />
                        ) : currentUser?.userType === "Patient" ? (
                            <PatientAppointment />
                        ) : (
                            <Navigate to="/login" replace />
                        )
                    }
                />

                <Route
                    path='profile'
                    element={
                        currentUser?.userType === "Admin" ? (
                            <AdminProfile />
                        ) : currentUser?.userType === "Doctor" ? (
                            <DoctorProfile />
                        ) : currentUser?.userType === "Patient" ? (
                            <PatientProfile />
                        ) : (
                            <Navigate to="/login" replace />
                        )
                    }
                />
            </Route>

            {/* Dedicated Hospital Login Portals */}
            <Route path='/login' element={<LoginPage />} />
            <Route path='/login/patient' element={<PatientLogin />} />
            <Route path='/patient-login' element={<PatientLogin />} />
            <Route path='/login/doctor' element={<DoctorLogin />} />
            <Route path='/doctor-login' element={<DoctorLogin />} />
            <Route path='/login/admin' element={<AdminLogin />} />
            <Route path='/admin-login' element={<AdminLogin />} />
            
            <Route path='/signup' element={<SignupPage />} />
            <Route path='*' element={<NotFound />} />
        </Routes>
    );
}