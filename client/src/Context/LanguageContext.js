import React, { createContext, useState, useEffect, useContext } from "react";

const LanguageContext = createContext();

export const translations = {
  en: {
    // Header & Brand
    hospitalName: "SPARSHA HOSPITALS",
    patientPortal: "Patient Care Portal",
    language: "Language",
    english: "English",
    kannada: "ಕನ್ನಡ (Kannada)",
    hindi: "हिन्दी (Hindi)",
    profile: "My Profile",
    signOut: "Sign Out",

    // Navigation
    dashboard: "Dashboard",
    appointments: "Appointments",
    prescriptions: "Prescriptions & Bills",
    myProfile: "Profile",
    logout: "Logout",

    // Patient Dashboard
    welcomeBack: "Welcome,",
    dashboardSubtitle: "SPARSHA HOSPITALS • Manage consultations, upcoming visits, and clinical records",
    today: "Today",
    upcomingAppointment: "Upcoming Appointment",
    bookNewAppointment: "Book Appointment",
    doctor: "Doctor",
    department: "Specialty / Department",
    appointmentTime: "Time Slot",
    location: "Location",
    clinicLocation: "SPARSHA HOSPITALS Outpatient Department, Block B",
    noUpcomingAppointments: "No upcoming appointments",
    noUpcomingDesc: "You do not have any upcoming visits scheduled with our doctors.",
    scheduleConsultationNow: "Schedule a Consultation",
    recentMedicalHistory: "Recent Medical History & Advice",
    viewAllPrescriptions: "View All Prescriptions",
    prescribedMedicines: "Prescribed Medicines",
    noMedicationsPrescribed: "No medications prescribed for this visit.",
    physicianRemarks: "Physician Advice & Remarks",
    noRemarks: "Routine evaluation completed. Follow standard preventive care.",
    listenAudio: "Read Aloud",
    stopAudio: "Stop Audio",
    viewFullPrescription: "View Full Prescription & Bill",
    noMedicalHistory: "No medical records on file yet",
    noMedicalHistoryDesc: "Your prescriptions, diagnoses, and lab notes will appear here following your visits.",

    // Language & Health Assistant Widget
    assistantBadge: "Multilingual Health Assistant",
    assistantTitle: "Language & Medical Care Assistant",
    assistantSubtitle: "Get instant explanations of medical terms, dosage timings, and hospital departments in Kannada, Hindi, or English.",
    openAssistant: "Language & Health Help",
    dosageGuideTitle: "Prescription Dosage Guide",
    dosageGuideDesc: "Understanding the abbreviations written on your prescription slips:",
    departmentGuideTitle: "Find the Right Specialist",
    departmentGuideDesc: "Simple guide to understand which department you need:",
    emergencyHelpTitle: "24/7 Hospital Helplines",
    emergencyHelpDesc: "Immediate medical assistance and ambulance services:",
    ambulanceNumber: "Ambulance: 108 / +91 80 2345 6789",
    receptionNumber: "Hospital Reception: +91 80 2345 6700",
    pharmacyNumber: "24-hr Pharmacy: +91 80 2345 6711",
    closeAssistant: "Close Assistant",
    typeOrSelectTerm: "Select a medical term or dosage to translate & explain:",
    explainLabel: "Explanation in Plain Language:",
    readExplanation: "Speak in Selected Language",

    // Appointments Page
    appointmentBookingTitle: "Book & Manage Doctor Appointments",
    appointmentBookingDesc: "Select a specialty department, choose a doctor, and pick an available consultation slot.",
    step1SelectDept: "1. Select Department",
    step2SelectDoctor: "2. Choose Doctor",
    step3SelectDate: "3. Choose Consultation Date",
    step4SelectSlot: "4. Pick Available Time Slot",
    allDepartments: "All Departments / Specialties",
    chooseDoctorPlaceholder: "-- Select a Doctor --",
    availableSlotsTitle: "Available Time Slots",
    availableSlotsHint: "Click on any highlighted slot card below to confirm your booking.",
    noSlotsForDate: "No available slots for this date and doctor. Please select another date or doctor.",
    bookedAppointmentsTitle: "Your Scheduled Appointments",
    bookedAppointmentsSubtitle: "Review, edit time, or cancel your confirmed consultations.",
    patientName: "Patient Name",
    doctorName: "Doctor Name",
    consultationDate: "Appointment Date",
    consultationTime: "Appointment Time",
    actions: "Actions",
    confirmBookingTitle: "Confirm Appointment Booking",
    submitBooking: "Confirm Booking",
    cancelAction: "Cancel",
    cancelAppointmentConfirm: "Are you sure you want to cancel this scheduled appointment?",
    bookingSuccess: "Appointment successfully booked!",
    appointmentCancelled: "Appointment cancelled successfully.",

    // Prescriptions Page
    prescriptionsPageTitle: "Prescriptions & Pharmacy Invoices",
    prescriptionsPageSubtitle: "Review diagnosis, medicine instructions, dosage frequency, and billing status.",
    medicineName: "Medicine Name",
    dosage: "Dosage / Instructions",
    quantity: "Quantity",
    totalAmount: "Total Amount",
    paymentStatus: "Payment Status",
    paid: "Paid",
    unpaid: "Pending Payment",
    payWithCard: "Pay Online / Card",
    viewInvoiceBtn: "View Invoice",
    noPrescriptionsFound: "No prescriptions found in your account.",

    // Profile Page
    profileTitle: "Patient Profile & Contact Records",
    profileSubtitle: "Verify your personal details, emergency contact info, and medical record identifier.",
    firstName: "First Name",
    lastName: "Last Name",
    emailAddress: "Email Address",
    phone: "Contact Phone Number",
    gender: "Gender",
    male: "Male",
    female: "Female",
    other: "Other",
    dateOfBirth: "Date of Birth",
    address: "Residential Address",
    saveProfileChanges: "Update Profile",
    profileSuccessMsg: "Profile details updated successfully!",
    profileErrorMsg: "Failed to update profile. Please check inputs.",

    // Home Landing Page
    homeNavAbout: "About Us",
    homeNavPortals: "Hospital Portals",
    homeNavSpecialties: "Specialties",
    homeNavFacilities: "Facilities",
    homeNavDoctors: "Doctors",
    homeNavContact: "Contact",
    doctorStaffLogin: "Doctor & Staff Login",
    patientLogin: "Patient Portal",
    adminLogin: "Admin Login",
    heroBadgeText: "Excellence in Clinical Care & Patient Wellness",
    heroTitlePart1: "Compassionate Care,",
    heroTitleHighlight: "Advanced Medicine",
    heroDescText: "Green Hills Hospital delivers cutting-edge multispecialty healthcare, 24/7 emergency response, modern diagnostics, and multilingual patient consultations in Kannada, Hindi, and English.",
    bookAppointmentBtn: "Book an Appointment",
    explorePortalsBtn: "Access Hospital Portals",
    statPatients: "50,000+",
    statPatientsLabel: "Patients Treated",
    statDoctors: "150+",
    statDoctorsLabel: "Specialist Doctors",
    statBeds: "350+",
    statBedsLabel: "Inpatient Beds",
    statEmergency: "24/7",
    statEmergencyLabel: "Emergency Care",
    accessHubTag: "Secure Hospital Portals",
    accessHubTitle: "Dedicated Access for Everyone",
    accessHubSubtitle: "Select your role below to securely access health records, consultation schedules, or administrative operations.",
    portalPatientTitle: "Patient Portal",
    portalPatientDesc: "Book appointments, access electronic prescriptions, review invoices, and receive multilingual audio assistance.",
    portalDoctorTitle: "Doctor & Staff Portal",
    portalDoctorDesc: "Manage clinical appointments, review patient medical histories, prescribe medications, and track daily OPD slots.",
    portalAdminTitle: "Hospital Administration",
    portalAdminDesc: "Manage doctor credentials, clinical departments, patient registrations, billing audits, and hospital analytics.",
    portalLoginBtn: "Secure Login",
    portalRegisterBtn: "New Patient Registration",
    specialtiesTag: "Clinical Centers of Excellence",
    specialtiesTitle: "Specialized Care Across All Disciplines",
    specialtiesSubtitle: "Our NABH-accredited hospital brings together world-class medical specialists and advanced medical technology.",
    facilitiesTag: "Modern Medical Infrastructure",
    facilitiesTitle: "Advanced Facilities & Patient Safety",
    facilitiesSubtitle: "Comprehensive 24/7 infrastructure designed for accurate diagnosis, emergency trauma response, and rapid recovery.",
    emergencyHotline: "24/7 Emergency & Trauma Care",
    callAmbulance: "Call Ambulance Hotline: 108",
  },

  kn: {
    // Header & Brand
    hospitalName: "SPARSHA HOSPITALS (ಸ್ಪರ್ಶ ಹಾಸ್ಪಿಟಲ್ಸ್)",
    patientPortal: "ರೋಗಿಗಳ ಆರೋಗ್ಯ ಪೋರ್ಟಲ್",
    language: "ಭಾಷೆ",
    english: "English",
    kannada: "ಕನ್ನಡ",
    hindi: "हिन्दी (Hindi)",
    profile: "ನನ್ನ ವಿವರಗಳು",
    signOut: "ಲಾಗ್ ಔಟ್",

    // Navigation
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    appointments: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳು",
    prescriptions: "ಔಷಧ ಚೀಟಿಗಳು & ಬಿಲ್",
    myProfile: "ಪ್ರೊಫೈಲ್",
    logout: "ನಿರ್ಗಮಿಸಿ (ಲಾಗ್ ಔಟ್)",

    // Patient Dashboard
    welcomeBack: "ಸ್ವಾಗತ,",
    dashboardSubtitle: "SPARSHA HOSPITALS ಹೆಲ್ತ್‌ಕೇರ್ • ನಿಮ್ಮ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳು, ವೈದ್ಯಕೀಯ ಸಮಾಲೋಚನೆಗಳು ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಸುಲಭವಾಗಿ ನಿರ್ವಹಿಸಿ",
    today: "ಇಂದು",
    upcomingAppointment: "ಮುಂಬರುವ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್",
    bookNewAppointment: "ಹೊಸ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಕಾಯ್ದಿರಿಸಿ",
    doctor: "ವೈದ್ಯರು",
    department: "ತಜ್ಞತೆ / ವಿಭಾಗ",
    appointmentTime: "ಸಮಯ",
    location: "ಸ್ಥಳ",
    clinicLocation: "SPARSHA HOSPITALS ಹೊರರೋಗಿ ವಿಭಾಗ, ಬಿ ಬ್ಲಾಕ್",
    noUpcomingAppointments: "ಯಾವುದೇ ಮುಂಬರುವ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳಿಲ್ಲ",
    noUpcomingDesc: "ನಿಮಗೆ ಸದ್ಯಕ್ಕೆ ಯಾವುದೇ ನಿಗದಿತ ವೈದ್ಯಕೀಯ ಭೇಟಿಗಳಿಲ್ಲ.",
    scheduleConsultationNow: "ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಲು ಸಮಯ ನಿಗದಿಪಡಿಸಿ",
    recentMedicalHistory: "ಇತ್ತೀಚಿನ ವೈದ್ಯಕೀಯ ಇತಿಹಾಸ ಮತ್ತು ಸಲಹೆಗಳು",
    viewAllPrescriptions: "ಎಲ್ಲಾ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ನೋಡಿ",
    prescribedMedicines: "ಸೂಚಿಸಲಾದ ಔಷಧಗಳು",
    noMedicationsPrescribed: "ಈ ಭೇಟಿಗೆ ಯಾವುದೇ ಔಷಧಗಳು ನೀಡಲಾಗಿಲ್ಲ.",
    physicianRemarks: "ವೈದ್ಯರ ಸಲಹೆ ಮತ್ತು ಟಿಪ್ಪಣಿಗಳು",
    noRemarks: "ಸಾಮಾನ್ಯ ತಪಾಸಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ. ಆರೋಗ್ಯಕರ ದಿನಚರಿಯನ್ನು ಪಾಲಿಸಿ.",
    listenAudio: "ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ",
    stopAudio: "ಧ್ವನಿ ನಿಲ್ಲಿಸಿ",
    viewFullPrescription: "ಸಂಪೂರ್ಣ ಔಷಧ ಚೀಟಿ ಮತ್ತು ಬಿಲ್ ವೀಕ್ಷಿಸಿ",
    noMedicalHistory: "ಇನ್ನೂ ಯಾವುದೇ ವೈದ್ಯಕೀಯ ದಾಖಲೆಗಳಿಲ್ಲ",
    noMedicalHistoryDesc: "ವೈದ್ಯರ ಭೇಟಿಯ ನಂತರ ನಿಮ್ಮ ಔಷಧಿ ಚೀಟಿಗಳು ಮತ್ತು ರಕ್ತ ತಪಾಸಣಾ ವಿವರಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",

    // Language & Health Assistant Widget
    assistantBadge: "ಬಹುಭಾಷಾ ಆರೋಗ್ಯ ಸಹಾಯಕ",
    assistantTitle: "ರೋಗಿ ಭಾಷಾ ಮತ್ತು ವೈದ್ಯಕೀಯ ಸಹಾಯಕ",
    assistantSubtitle: "ನಿಮ್ಮ ಔಷಧಗಳು, ತೆಗೆದುಕೊಳ್ಳುವ ಸಮಯ ಮತ್ತು ಆಸ್ಪತ್ರೆ ವಿಭಾಗಗಳನ್ನು ಕನ್ನಡದಲ್ಲೇ ಸರಳವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.",
    openAssistant: "ಭಾಷೆ ಮತ್ತು ಆರೋಗ್ಯ ಸಹಾಯಕಿ",
    dosageGuideTitle: "ಔಷಧ ತೆಗೆದುಕೊಳ್ಳುವ ಸಮಯದ ಮಾಹಿತಿ (Dosage Guide)",
    dosageGuideDesc: "ವೈದ್ಯರ ಚೀಟಿಯಲ್ಲಿ ಬರೆದಿರುವ ಸಂಕ್ಷಿಪ್ತ ಪದಗಳ ಅರ್ಥ:",
    departmentGuideTitle: "ಸೂಕ್ತ ತಜ್ಞ ವೈದ್ಯರನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    departmentGuideDesc: "ನಿಮ್ಮ ಸಮಸ್ಯೆಗೆ ಯಾವ ವಿಭಾಗಕ್ಕೆ ಹೋಗಬೇಕು ಎಂಬುದರ ವಿವರಣೆ:",
    emergencyHelpTitle: "24/7 ಆಸ್ಪತ್ರೆ ತುರ್ತು ಸಹಾಯವಾಣಿ",
    emergencyHelpDesc: "ತುರ್ತು ವೈದ್ಯಕೀಯ ನೆರವು ಮತ್ತು ಆಂಬ್ಯುಲೆನ್ಸ್ ಸೇವೆಗಳು:",
    ambulanceNumber: "ಆಂಬ್ಯುಲೆನ್ಸ್: 108 / +91 80 2345 6789",
    receptionNumber: "ಆಸ್ಪತ್ರೆ ಸ್ವಾಗತ ಕೌಂಟರ್: +91 80 2345 6700",
    pharmacyNumber: "24 ಗಂಟೆ ಔಷಧಾಲಯ: +91 80 2345 6711",
    closeAssistant: "ಸಹಾಯಕ ಮುಚ್ಚಿ",
    typeOrSelectTerm: "ವಿವರಣೆ ಪಡೆಯಲು ವೈದ್ಯಕೀಯ ಪದ ಅಥವಾ ಔಷಧ ಪ್ರಮಾಣವನ್ನು ಆರಿಸಿ:",
    explainLabel: "ಸರಳ ಕನ್ನಡದಲ್ಲಿ ವಿವರಣೆ:",
    readExplanation: "ಕನ್ನಡ ಧ್ವನಿಯಲ್ಲಿ ಆಲಿಸಿ",

    // Appointments Page
    appointmentBookingTitle: "ವೈದ್ಯರ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕಿಂಗ್",
    appointmentBookingDesc: "ವಿಭಾಗವನ್ನು ಆರಿಸಿ, ವೈದ್ಯರನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಲಭ್ಯವಿರುವ ದಿನಾಂಕ-ಸಮಯವನ್ನು ಕಾಯ್ದಿರಿಸಿ.",
    step1SelectDept: "1. ವಿಭಾಗವನ್ನು ಆರಿಸಿ",
    step2SelectDoctor: "2. ವೈದ್ಯರನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    step3SelectDate: "3. ದಿನಾಂಕ ಆಯ್ಕೆಮಾಡಿ",
    step4SelectSlot: "4. ಲಭ್ಯವಿರುವ ಸಮಯದ ಸ್ಲಾಟ್ ಆರಿಸಿ",
    allDepartments: "ಎಲ್ಲಾ ವಿಭಾಗಗಳು / ತಜ್ಞತೆಗಳು",
    chooseDoctorPlaceholder: "-- ವೈದ್ಯರನ್ನು ಆಯ್ಕೆಮಾಡಿ --",
    availableSlotsTitle: "ಲಭ್ಯವಿರುವ ಸಮಯ ಸ್ಲಾಟ್‌ಗಳು",
    availableSlotsHint: "ಬುಕ್ ಮಾಡಲು ಕೆಳಗಿನ ಹಸಿರು ಸಮಯ ಸ್ಲಾಟ್‌ಗಳಲ್ಲಿ ಒಂದನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.",
    noSlotsForDate: "ಆಯ್ಕೆಮಾಡಿದ ದಿನಾಂಕ ಮತ್ತು ವೈದ್ಯರಿಗೆ ಯಾವುದೇ ಸ್ಲಾಟ್‌ಗಳು ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಬೇರೆ ದಿನಾಂಕ ಪ್ರಯತ್ನಿಸಿ.",
    bookedAppointmentsTitle: "ನಿಮ್ಮ ನಿಗದಿತ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳು",
    bookedAppointmentsSubtitle: "ನಿಮ್ಮ ಸಮಾಲೋಚನೆ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಅಥವಾ ರದ್ದುಗೊಳಿಸಿ.",
    patientName: "ರೋಗಿಯ ಹೆಸರು",
    doctorName: "ವೈದ್ಯರ ಹೆಸರು",
    consultationDate: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ದಿನಾಂಕ",
    consultationTime: "ಸಮಯ",
    actions: "ಕ್ರಿಯೆಗಳು",
    confirmBookingTitle: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಕಾಯ್ದಿರಿಸುವಿಕೆ ಖಚಿತಪಡಿಸಿ",
    submitBooking: "ಖಚಿತಪಡಿಸಿ ಮತ್ತು ಬುಕ್ ಮಾಡಿ",
    cancelAction: "ರದ್ದುಮಾಡಿ",
    cancelAppointmentConfirm: "ಈ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ರದ್ದುಗೊಳಿಸಲು ನೀವು ಖಚಿತವಾಗಿದ್ದೀರಾ?",
    bookingSuccess: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಯಶಸ್ವಿಯಾಗಿ ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ!",
    appointmentCancelled: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ.",

    // Prescriptions Page
    prescriptionsPageTitle: "ಔಷಧ ಚೀಟಿಗಳು & ಬಿಲ್‌ಗಳು",
    prescriptionsPageSubtitle: "ವೈದ್ಯರ ಸಲಹೆ, ಔಷಧ ತೆಗೆದುಕೊಳ್ಳುವ ಸೂಚನೆಗಳು ಮತ್ತು ಬಿಲ್ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    medicineName: "ಔಷಧದ ಹೆಸರು",
    dosage: "ಮಾತ್ರೆ ಪ್ರಮಾಣ & ನಿಯಮ",
    quantity: "ಪ್ರಮಾಣ",
    totalAmount: "ಒಟ್ಟು ಮೊತ್ತ",
    paymentStatus: "ಪಾವತಿ ಸ್ಥಿತಿ",
    paid: "ಪಾವತಿಸಲಾಗಿದೆ",
    unpaid: "ಪಾವತಿ ಬಾಕಿ ಇದೆ",
    payWithCard: "ಆನ್‌ಲೈನ್ ಪಾವತಿ",
    viewInvoiceBtn: "ಬಿಲ್ ವೀಕ್ಷಿಸಿ",
    noPrescriptionsFound: "ಯಾವುದೇ ಔಷಧ ಚೀಟಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",

    // Profile Page
    profileTitle: "ರೋಗಿಯ ಪ್ರೊಫೈಲ್ ಮತ್ತು ಸಂಪರ್ಕ ಮಾಹಿತಿ",
    profileSubtitle: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ವಿವರಗಳು ಮತ್ತು ತುರ್ತು ಸಂಪರ್ಕ ಸಂಖ್ಯೆಯನ್ನು ಪರಿಷ್ಕೃತವಾಗಿರಿಸಿ.",
    firstName: "ಮೊದಲ ಹೆಸರು",
    lastName: "ಕೊನೆಯ ಹೆಸರು / ಉಪನಾಮ",
    emailAddress: "ಇಮೇಲ್ ವಿಳಾಸ",
    phone: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    gender: "ಲಿಂಗ",
    male: "ಪುರುಷ",
    female: "ಮಹಿಳೆ",
    other: "ಇತರೆ",
    dateOfBirth: "ಹುಟ್ಟಿದ ದಿನಾಂಕ",
    address: "ವಾಸಿಸುವ ವಿಳಾಸ",
    saveProfileChanges: "ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಿ",
    profileSuccessMsg: "ಪ್ರೊಫೈಲ್ ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ!",
    profileErrorMsg: "ಪ್ರೊಫೈಲ್ ನವೀಕರಣ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ.",

    // Home Landing Page
    homeNavAbout: "ನಮ್ಮ ಬಗ್ಗೆ",
    homeNavPortals: "ಆಸ್ಪತ್ರೆ ಪೋರ್ಟಲ್‌ಗಳು",
    homeNavSpecialties: "ವಿಭಾಗಗಳು",
    homeNavFacilities: "ಸೌಲಭ್ಯಗಳು",
    homeNavDoctors: "ವೈದ್ಯರು",
    homeNavContact: "ಸಂಪರ್ಕ",
    doctorStaffLogin: "ವೈದ್ಯರು & ಸಿಬ್ಬಂದಿ ಲಾಗಿನ್",
    patientLogin: "ರೋಗಿಗಳ ಪೋರ್ಟಲ್",
    adminLogin: "ನಿರ್ವಾಹಕ ಲಾಗಿನ್",
    heroBadgeText: "ಅತ್ಯುನ್ನತ ವೈದ್ಯಕೀಯ ಚಿಕಿತ್ಸೆ ಮತ್ತು ರೋಗಿಗಳ ಕಾಳಜಿ",
    heroTitlePart1: "ವಿಶ್ವಾಸಾರ್ಹ ವೈದ್ಯಕೀಯ ಆರೈಕೆ,",
    heroTitleHighlight: "ಸುಧಾರಿತ ಚಿಕಿತ್ಸೆ",
    heroDescText: "ಗ್ರೀನ್ ಹಿಲ್ಸ್ ಆಸ್ಪತ್ರೆಯು ಅತ್ಯಾಧುನಿಕ ವೈದ್ಯಕೀಯ ತಂತ್ರಜ್ಞಾನ, 24/7 ತುರ್ತು ಆಂಬ್ಯುಲೆನ್ಸ್ ಸೇವೆ ಹಾಗೂ ಕನ್ನಡ, ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಭಾಷೆಗಳಲ್ಲಿ ಸುಲಭ ಸಮಾಲೋಚನೆ ಒದಗಿಸುತ್ತದೆ.",
    bookAppointmentBtn: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಕಾಯ್ದಿರಿಸಿ",
    explorePortalsBtn: "ಪೋರ್ಟಲ್‌ಗಳನ್ನು ಪ್ರವೇಶಿಸಿ",
    statPatients: "50,000+",
    statPatientsLabel: "ಗುಣಮುಖ ರೋಗಿಗಳು",
    statDoctors: "150+",
    statDoctorsLabel: "ತಜ್ಞ ವೈದ್ಯರು",
    statBeds: "350+",
    statBedsLabel: "ಒಳರೋಗಿ ಹಾಸಿಗೆಗಳು",
    statEmergency: "24/7",
    statEmergencyLabel: "ತುರ್ತು ಚಿಕಿತ್ಸೆ",
    accessHubTag: "ಆಸ್ಪತ್ರೆ ಪೋರ್ಟಲ್‌ಗಳು",
    accessHubTitle: "ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಪ್ರತ್ಯೇಕ ಲಾಗಿನ್ ವ್ಯವಸ್ಥೆ",
    accessHubSubtitle: "ನಿಮ್ಮ ಪಾತ್ರವನ್ನು ಆರಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಆರೋಗ್ಯ ದಾಖಲೆಗಳು, ವೇಳಾಪಟ್ಟಿ ಅಥವಾ ಆಡಳಿತ ವ್ಯವಸ್ಥೆಯನ್ನು ಪ್ರವೇಶಿಸಿ.",
    portalPatientTitle: "ರೋಗಿಗಳ ಪೋರ್ಟಲ್",
    portalPatientDesc: "ವೈದ್ಯರ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ, ಡಿಜಿಟಲ್ ಔಷಧ ಚೀಟಿ ಪಡೆಯಿರಿ, ಬಿಲ್ ವೀಕ್ಷಿಸಿ ಮತ್ತು ಧ್ವನಿ ಸಹಾಯ ಪಡೆಯಿರಿ.",
    portalDoctorTitle: "ವೈದ್ಯರು ಮತ್ತು ಸಿಬ್ಬಂದಿ ಪೋರ್ಟಲ್",
    portalDoctorDesc: "ದೈನಂದಿನ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಿ, ರೋಗಿಗಳ ಆರೋಗ್ಯ ಇತಿಹಾಸ ವೀಕ್ಷಿಸಿ ಮತ್ತು ಔಷಧ ಚೀಟಿಗಳನ್ನು ರಚಿಸಿ.",
    portalAdminTitle: "ಆಸ್ಪತ್ರೆ ಆಡಳಿತ ಮಂಡಳಿ",
    portalAdminDesc: "ವೈದ್ಯರ ವಿವರ, ಆಸ್ಪತ್ರೆ ವಿಭಾಗಗಳು, ರೋಗಿಗಳ ಪ್ರವೇಶ ಮತ್ತು ಹಣಕಾಸು ಲೆಕ್ಕಪತ್ರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    portalLoginBtn: "ಸುರಕ್ಷಿತ ಲಾಗಿನ್",
    portalRegisterBtn: "ಹೊಸ ರೋಗಿ ನೋಂದಣಿ",
    specialtiesTag: "ಪ್ರಮುಖ ಚಿಕಿತ್ಸಾ ಕೇಂದ್ರಗಳು",
    specialtiesTitle: "ಎಲ್ಲಾ ಪ್ರಮುಖ ರೋಗಗಳಿಗೆ ತಜ್ಞ ಚಿಕಿತ್ಸೆ",
    specialtiesSubtitle: "ನಮ್ಮ NABH ಮಾನ್ಯತೆ ಪಡೆದ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ನುರಿತ ತಜ್ಞ ವೈದ್ಯರ ತಂಡ ಮತ್ತು ವಿಶ್ವದರ್ಜೆಯ ಚಿಕಿತ್ಸಾ ಸೌಲಭ್ಯವಿದೆ.",
    facilitiesTag: "ಆಧುನಿಕ ಸೌಲಭ್ಯಗಳು",
    facilitiesTitle: "ಉನ್ನತ ಸೌಲಭ್ಯಗಳು & ರೋಗಿಗಳ ಸುರಕ್ಷತೆ",
    facilitiesSubtitle: "ನಿಖರ ರೋಗನಿರ್ಣಯ ಮತ್ತು ಶೀಘ್ರ ಚೇತರಿಕೆಗೆ ೨೪ ಗಂಟೆಗಳ ಕಾಲ ಸುಸಜ್ಜಿತ ತುರ್ತು ಚಿಕಿತ್ಸಾ ಘಟಕ.",
    emergencyHotline: "24/7 ತುರ್ತು ಮತ್ತು ಆಂಬ್ಯುಲೆನ್ಸ್ ಸೇವೆ",
    callAmbulance: "ತುರ್ತು ಆಂಬ್ಯುಲೆನ್ಸ್ ಕರೆ ಮಾಡಿ: 108",
  },

  hi: {
    // Header & Brand
    hospitalName: "SPARSHA HOSPITALS (स्पर्श हॉस्पिटल्स)",
    patientPortal: "मरीज देखभाल केंद्र",
    language: "भाषा",
    english: "English",
    kannada: "ಕನ್ನಡ (Kannada)",
    hindi: "हिन्दी",
    profile: "मेरी प्रोफ़ाइल",
    signOut: "लॉग आउट",

    // Navigation
    dashboard: "डैशबोर्ड",
    appointments: "अपॉइंटमेंट्स",
    prescriptions: "पर्चे और बिल",
    myProfile: "प्रोफ़ाइल",
    logout: "लॉग आउट",

    // Patient Dashboard
    welcomeBack: "नमस्ते,",
    dashboardSubtitle: "SPARSHA HOSPITALS हेल्थकेयर • अपनी नियुक्तियां, चिकित्सा परामर्श और स्वास्थ्य रिकॉर्ड आसानी से प्रबंधित करें",
    today: "आज",
    upcomingAppointment: "आगामी अपॉइंटमेंट",
    bookNewAppointment: "नया अपॉइंटमेंट बुक करें",
    doctor: "डॉक्टर",
    department: "विशेषज्ञता / विभाग",
    appointmentTime: "समय स्लॉट",
    location: "स्थान",
    clinicLocation: "SPARSHA HOSPITALS ओपीडी विभाग, ब्लॉक बी",
    noUpcomingAppointments: "कोई आगामी अपॉइंटमेंट नहीं है",
    noUpcomingDesc: "आपके पास डॉक्टरों के साथ कोई आगामी परामर्श निर्धारित नहीं है।",
    scheduleConsultationNow: "परामर्श निर्धारित करें",
    recentMedicalHistory: "हालिया चिकित्सा इतिहास और सलाह",
    viewAllPrescriptions: "सभी पर्चे देखें",
    prescribedMedicines: "निर्धारित दवाएं",
    noMedicationsPrescribed: "इस परामर्श में कोई दवा नहीं दी गई है।",
    physicianRemarks: "डॉक्टर की सलाह एवं टिप्पणी",
    noRemarks: "नियमित मूल्यांकन पूरा हुआ। मानक निवारक देखभाल का पालन करें।",
    listenAudio: "सुनें (आवाज सहायता)",
    stopAudio: "आवाज बंद करें",
    viewFullPrescription: "पूरा नुस्खा और बिल देखें",
    noMedicalHistory: "अभी तक कोई मेडिकल रिकॉर्ड उपलब्ध नहीं है",
    noMedicalHistoryDesc: "डॉक्टर से परामर्श के बाद आपके पर्चे और टेस्ट रिपोर्ट यहां दिखाई देंगे।",

    // Language & Health Assistant Widget
    assistantBadge: "बहुभाषी स्वास्थ्य सहायक",
    assistantTitle: "मरीज भाषा एवं चिकित्सा सहायक",
    assistantSubtitle: "अपनी दवाओं के समय, खुराक और अस्पताल के विभागों को हिंदी में आसानी से समझें।",
    openAssistant: "भाषा और स्वास्थ्य सहायता",
    dosageGuideTitle: "दवा खुराक एवं समय गाइड (Dosage Guide)",
    dosageGuideDesc: "पर्चे पर लिखे संक्षिप्त शब्दों का सरल अर्थ:",
    departmentGuideTitle: "सही विशेषज्ञ डॉक्टर चुनें",
    departmentGuideDesc: "अपनी बीमारी के अनुसार सही विभाग चुनने की मार्गदर्शिका:",
    emergencyHelpTitle: "24/7 आपातकालीन हेल्पलाइन",
    emergencyHelpDesc: "तत्काल चिकित्सा सहायता और एम्बुलेंस सेवाएं:",
    ambulanceNumber: "एम्बुलेंस: 108 / +91 80 2345 6789",
    receptionNumber: "अस्पताल रिसेप्शन: +91 80 2345 6700",
    pharmacyNumber: "24 घंटे फार्मेसी: +91 80 2345 6711",
    closeAssistant: "सहायक बंद करें",
    typeOrSelectTerm: "समझने के लिए कोई दवा खुराक या मेडिकल शब्द चुनें:",
    explainLabel: "सरल भाषा में व्याख्या:",
    readExplanation: "हिंदी आवाज में सुनें",

    // Appointments Page
    appointmentBookingTitle: "डॉक्टर अपॉइंटमेंट बुक और प्रबंधित करें",
    appointmentBookingDesc: "विशेषज्ञ विभाग चुनें, डॉक्टर का चयन करें और सुविधाजनक समय स्लॉट बुक करें।",
    step1SelectDept: "1. विभाग चुनें",
    step2SelectDoctor: "2. डॉक्टर चुनें",
    step3SelectDate: "3. परामर्श की तारीख चुनें",
    step4SelectSlot: "4. उपलब्ध समय स्लॉट चुनें",
    allDepartments: "सभी विभाग / विशेषताएं",
    chooseDoctorPlaceholder: "-- डॉक्टर चुनें --",
    availableSlotsTitle: "उपलब्ध समय स्लॉट",
    availableSlotsHint: "अपनी बुकिंग पक्की करने के लिए नीचे दिए गए हरे स्लॉट पर क्लिक करें।",
    noSlotsForDate: "इस तारीख और डॉक्टर के लिए कोई स्लॉट उपलब्ध नहीं है। कृपया दूसरी तारीख चुनें।",
    bookedAppointmentsTitle: "आपकी निर्धारित नियुक्तियां",
    bookedAppointmentsSubtitle: "अपने परामर्श की जानकारी देखें या जरूरत पड़ने पर रद्द करें।",
    patientName: "मरीज का नाम",
    doctorName: "डॉक्टर का नाम",
    consultationDate: "अपॉइंटमेंट तारीख",
    consultationTime: "अपॉइंटमेंट समय",
    actions: "कार्रवाई",
    confirmBookingTitle: "अपॉइंटमेंट बुकिंग की पुष्टि करें",
    submitBooking: "पुष्टि करें और बुक करें",
    cancelAction: "रद्द करें",
    cancelAppointmentConfirm: "क्या आप वाकई इस अपॉइंटमेंट को रद्द करना चाहते हैं?",
    bookingSuccess: "अपॉइंटमेंट सफलतापूर्वक बुक हो गया!",
    appointmentCancelled: "अपॉइंटमेंट रद्द कर दिया गया है।",

    // Prescriptions Page
    prescriptionsPageTitle: "चिकित्सा नुस्खे और फार्मेसी बिल",
    prescriptionsPageSubtitle: "डॉक्टर की सलाह, दवा का समय, निर्देश और बिलिंग स्थिति देखें।",
    medicineName: "दवा का नाम",
    dosage: "खुराक / निर्देश",
    quantity: "मात्रा",
    totalAmount: "कुल राशि",
    paymentStatus: "भुगतान स्थिति",
    paid: "भुगतान हो गया",
    unpaid: "भुगतान लंबित",
    payWithCard: "ऑनलाइन भुगतान करें",
    viewInvoiceBtn: "बिल देखें",
    noPrescriptionsFound: "कोई नुस्खा नहीं मिला।",

    // Profile Page
    profileTitle: "मरीज प्रोफ़ाइल एवं संपर्क विवरण",
    profileSubtitle: "अपनी व्यक्तिगत जानकारी और आपातकालीन संपर्क नंबर को अद्यतित रखें।",
    firstName: "पहला नाम",
    lastName: "उपनाम (अंतिम नाम)",
    emailAddress: "ईमेल पता",
    phone: "फ़ोन नंबर",
    gender: "लिंग",
    male: "पुरुष",
    female: "महिला",
    other: "अन्य",
    dateOfBirth: "जन्म तिथि",
    address: "निवास का पता",
    saveProfileChanges: "प्रोफ़ाइल अपडेट करें",
    profileSuccessMsg: "प्रोफ़ाइल सफलतापूर्वक अपडेट हो गई!",
    profileErrorMsg: "प्रोफ़ाइल अपडेट विफल रहा। कृपया जांचें।",

    // Home Landing Page
    homeNavAbout: "हमारे बारे में",
    homeNavPortals: "अस्पताल पोर्टल",
    homeNavSpecialties: "विभाग",
    homeNavFacilities: "सुविधाएं",
    homeNavDoctors: "चिकित्सक",
    homeNavContact: "संपर्क",
    doctorStaffLogin: "डॉक्टर और स्टाफ लॉगिन",
    patientLogin: "मरीज़ पोर्टल",
    adminLogin: "व्यवस्थापक लॉगिन",
    heroBadgeText: "उत्कृष्ट नैदानिक देखभाल एवं मरीज़ कल्याण",
    heroTitlePart1: "सहानुभूतिपूर्ण देखभाल,",
    heroTitleHighlight: "उन्नत चिकित्सा",
    heroDescText: "ग्रीन हिल्स अस्पताल अत्याधुनिक स्वास्थ्य सेवा, 24/7 आपातकालीन एम्बुलेंस सेवा और कन्नड़, हिंदी और अंग्रेजी में सहज परामर्श प्रदान करता है।",
    bookAppointmentBtn: "अपॉइंटमेंट बुक करें",
    explorePortalsBtn: "पोर्टल खोलें",
    statPatients: "50,000+",
    statPatientsLabel: "उपचारित मरीज़",
    statDoctors: "150+",
    statDoctorsLabel: "विशेषज्ञ डॉक्टर",
    statBeds: "350+",
    statBedsLabel: "अस्पताल बेड",
    statEmergency: "24/7",
    statEmergencyLabel: "आपातकालीन देखभाल",
    accessHubTag: "अस्पताल पोर्टल",
    accessHubTitle: "सभी के लिए समर्पित डिजिटल पोर्टल",
    accessHubSubtitle: "अपने स्वास्थ्य रिकॉर्ड, ओपीडी शेड्यूल या प्रशासनिक कार्यों तक पहुंचने के लिए अपनी भूमिका चुनें।",
    portalPatientTitle: "मरीज़ पोर्टल",
    portalPatientDesc: "अपॉइंटमेंट बुक करें, डिजिटल पर्चे देखें, बिल जांचें और बहुभाषी ऑडियो सहायता प्राप्त करें।",
    portalDoctorTitle: "डॉक्टर एवं स्टाफ पोर्टल",
    portalDoctorDesc: "दैनिक ओपीडी प्रबंधित करें, मरीज़ों का इतिहास देखें, नुस्खे लिखें और आपातकालीन समन्वय करें।",
    portalAdminTitle: "अस्पताल प्रशासन",
    portalAdminDesc: "डॉक्टर क्रेडेंशियल, नैदानिक विभाग, मरीज़ प्रवेश, बिलिंग ऑडिट और रिपोर्ट प्रबंधित करें।",
    portalLoginBtn: "सुरक्षित लॉगिन",
    portalRegisterBtn: "नया मरीज़ पंजीकरण",
    specialtiesTag: "प्रमुख चिकित्सा केंद्र",
    specialtiesTitle: "सभी प्रमुख रोगों के लिए विशेषज्ञ देखभाल",
    specialtiesSubtitle: "हमारा NABH-मान्यता प्राप्त अस्पताल अनुभवी विशेषज्ञों और आधुनिक चिकित्सा उपकरणों से सुसज्जित है।",
    facilitiesTag: "आधुनिक सुविधाएं",
    facilitiesTitle: "उन्नत बुनियादी ढांचा एवं सुरक्षा",
    facilitiesSubtitle: "सटीक निदान, त्वरित आपातकालीन प्रतिक्रिया और मरीज़ों के आरामदायक उपचार के लिए 24/7 सुविधाएं।",
    emergencyHotline: "24/7 आपातकालीन एवं ट्रॉमा सेवा",
    callAmbulance: "आपातकालीन एम्बुलेंस हेल्पलाइन: 108",
  }
};

export const medicalGlossary = [
  {
    term: "OD (Once Daily)",
    category: "dosage",
    en: "Take the medication once every 24 hours, preferably at the same time each day.",
    kn: "ದಿನಕ್ಕೆ ಒಂದು ಬಾರಿ ಮಾತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ. ಪ್ರತಿದಿನ ಒಂದೇ ಸಮಯದಲ್ಲಿ ತೆಗೆದುಕೊಳ್ಳುವುದು ಸೂಕ್ತ.",
    hi: "दवा दिन में केवल एक बार लें, प्रतिदिन एक ही निश्चित समय पर लेना बेहतर है।"
  },
  {
    term: "BD / BID (Twice Daily)",
    category: "dosage",
    en: "Take twice daily, once in the morning and once at night, about 12 hours apart.",
    kn: "ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ - ಬೆಳಿಗ್ಗೆ ಒಮ್ಮೆ ಮತ್ತು ರಾತ್ರಿ ಒಮ್ಮೆ (12 ಗಂಟೆಗಳ ಅಂತರದಲ್ಲಿ) ತೆಗೆದುಕೊಳ್ಳಿ.",
    hi: "दिन में दो बार लें - एक बार सुबह और एक बार रात को, लगभग 12 घंटे के अंतर पर।"
  },
  {
    term: "TDS / TID (Three Times Daily)",
    category: "dosage",
    en: "Take three times daily - morning, afternoon, and night.",
    kn: "ದಿನಕ್ಕೆ ಮೂರು ಬಾರಿ - ಬೆಳಿಗ್ಗೆ, ಮಧ್ಯಾಹ್ನ ಮತ್ತು ರಾತ್ರಿ ತೆಗೆದುಕೊಳ್ಳಿ.",
    hi: "दिन में तीन बार लें - सुबह, दोपहर और रात को।"
  },
  {
    term: "PC (Post Cibum / After Food)",
    category: "dosage",
    en: "Take medication within 20 to 30 minutes after having your meal to avoid stomach upset.",
    kn: "ಊಟ ಅಥವಾ ತಿಂಡಿ ತಿಂದ 20-30 ನಿಮಿಷಗಳ ನಂತರ ತೆಗೆದುಕೊಳ್ಳಿ.",
    hi: "पेट की समस्या से बचने के लिए खाना खाने के 20-30 मिनट बाद दवा लें।"
  },
  {
    term: "AC (Ante Cibum / Before Food)",
    category: "dosage",
    en: "Take medication on an empty stomach, at least 30 to 60 minutes before meals.",
    kn: "ಊಟಕ್ಕಿಂತ ಅರ್ಧ ಅಥವಾ ಒಂದು ಗಂಟೆ ಮುಂಚಿತವಾಗಿ ಖಾಲಿ ಹೊಟ್ಟೆಯಲ್ಲಿ ತೆಗೆದುಕೊಳ್ಳಿ.",
    hi: "भोजन करने से कम से कम 30 से 60 मिनट पहले खाली पेट दवा लें।"
  },
  {
    term: "SOS (Si Opus Sit / As Needed)",
    category: "dosage",
    en: "Take only when necessary, such as severe pain, high fever, or acute symptoms.",
    kn: "ಅಗತ್ಯವಿದ್ದಾಗ ಮಾತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ (ತೀವ್ರ ನೋವು, ಜ್ವರ ಅಥವಾ ತುರ್ತು ಲಕ್ಷಣಗಳು ಇದ್ದಾಗ ಮಾತ್ರ).",
    hi: "केवल आवश्यकता पड़ने पर ही लें, जैसे तेज दर्द या तेज बुखार होने पर।"
  },
  {
    term: "Cardiology (ಹೃದಯಶಾಸ್ತ್ರ / कार्डियोलॉजी)",
    category: "dept",
    en: "Specialized care for heart health, blood pressure, chest pain, and cardiovascular conditions.",
    kn: "ಹೃದಯದ ಆರೋಗ್ಯ, ರಕ್ತದೊತ್ತಡ (BP), ಎದೆನೋವು ಮತ್ತು ಹೃದಯ ಸಂಬಂಧಿ ತೊಂದರೆಗಳ ತಜ್ಞ ಚಿಕಿತ್ಸೆ.",
    hi: "हृदय स्वास्थ्य, रक्तचाप (बीपी), सीने में दर्द और हृदय रोगों की विशेषज्ञ देखभाल।"
  },
  {
    term: "Orthopedics (ಮೂಳೆ ರೋಗ ವಿಭಾಗ / आर्थोपेडिक्स)",
    category: "dept",
    en: "Specialist care for bones, joints, fractures, arthritis, spine, and muscle injuries.",
    kn: "ಮೂಳೆ ಮುರಿತ, ಕೀಲು ನೋವು, ಸಂಧಿವಾತ ಮತ್ತು ಬೆನ್ನುಹುರಿ ಸಂಬಂಧಿತ ಸಮಸ್ಯೆಗಳ ತಜ್ಞ ಚಿಕಿತ್ಸೆ.",
    hi: "हड्डी, जोड़ों का दर्द, फ्रैक्चर, गठिया और रीढ़ की समस्याओं के विशेषज्ञ।"
  },
  {
    term: "Pediatrics (ಮಕ್ಕಳ ವೈದ್ಯಕೀಯ ವಿಭಾಗ / बाल रोग)",
    category: "dept",
    en: "Medical care, growth monitoring, vaccinations, and illnesses for babies and children.",
    kn: "ಶಿಶುಗಳು ಮತ್ತು ಮಕ್ಕಳ ಆರೋಗ್ಯ ತಪಾಸಣೆ, ಲಸಿಕೆಗಳು ಮತ್ತು ಮಕ್ಕಳ ರೋಗಗಳ ತಜ್ಞ ಚಿಕಿತ್ಸೆ.",
    hi: "शिशुओं और बच्चों के स्वास्थ्य, विकास, टीकाकरण और बीमारियों की देखभाल।"
  },
  {
    term: "Dermatology (ಚರ್ಮಶಾಸ್ತ್ರ / त्वचा रोग)",
    category: "dept",
    en: "Diagnosis and treatments for skin allergies, rashes, acne, hair, and nail problems.",
    kn: "ಚರ್ಮದ ಅಲರ್ಜಿ, ತುರಿಕೆ, ಮೊಡವೆ, ಕೂದಲು ಮತ್ತು ಉಗುರಿನ ಸಮಸ್ಯೆಗಳ ಚಿಕಿತ್ಸಾ ವಿಭಾಗ.",
    hi: "त्वचा की एलर्जी, दाने, मुंहासे, बाल और नाखूनों की समस्याओं का इलाज।"
  },
  {
    term: "General Medicine (ಸಾಮಾನ್ಯ ಔಷಧ ವಿಭಾಗ / जनरल मेडिसिन)",
    category: "dept",
    en: "Comprehensive diagnosis for fever, infections, diabetes, cough, and general health checkups.",
    kn: "ಜ್ವರ, ಸೋಂಕು, ಮಧುಮೇಹ (ಶುಗರ್), ಕೆಮ್ಮು ಮತ್ತು ಸಾಮಾನ್ಯ ದೈಹಿಕ ತಪಾಸಣೆಯ ವಿಭಾಗ.",
    hi: "बुखार, संक्रमण, मधुमेह (शुगर), खांसी और सामान्य स्वास्थ्य जांच के लिए।"
  }
];

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem("hospital_patient_lang") || "en";
  });

  const setLanguage = (lang) => {
    if (["en", "kn", "hi"].includes(lang)) {
      setLanguageState(lang);
      localStorage.setItem("hospital_patient_lang", lang);
    }
  };

  const t = (key) => {
    const langDict = translations[language] || translations.en;
    return langDict[key] !== undefined ? langDict[key] : (translations.en[key] || key);
  };

  const speakText = (text, customLang) => {
    if (!('speechSynthesis' in window)) {
      alert("Text-to-speech audio is not supported in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    if (!text) return;

    const utterance = new SpeechSynthesisUtterance(text);
    const targetLang = customLang || language;
    if (targetLang === 'kn') {
      utterance.lang = 'kn-IN';
    } else if (targetLang === 'hi') {
      utterance.lang = 'hi-IN';
    } else {
      utterance.lang = 'en-US';
    }
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        speakText,
        stopSpeaking,
        medicalGlossary
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
export default LanguageContext;
