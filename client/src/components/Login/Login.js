import React from 'react';
import { useLocation } from "react-router-dom";
import PatientLogin from './PatientLogin';
import DoctorLogin from './DoctorLogin';
import AdminLogin from './AdminLogin';

/**
 * Unified Login Gateway:
 * Intelligently routes between specialized Patient, Doctor, and Admin login portals
 * based on the ?role= query parameter, defaulting to the Patient Health Portal.
 */
function Login() {
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const roleParam = searchParams.get('role');

    if (roleParam === 'doctor') {
        return <DoctorLogin />;
    }

    if (roleParam === 'admin') {
        return <AdminLogin />;
    }

    return <PatientLogin />;
}

export default Login;
