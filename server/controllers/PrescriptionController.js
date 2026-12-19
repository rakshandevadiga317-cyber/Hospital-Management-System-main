const Prescription = require("../models/prescription.js");
const Appointment = require("../models/appointment.js");
const Patient = require("../models/patient.js");
const Doctor = require("../models/doctor.js");

const getPrescriptions = async (req, res) => {
    try {
        let userType = req.sender.userType;
        let prescriptions = [];

        if (userType === 'Patient') {
            let patientId = req.sender.patientId;
            if (!patientId) {
                const patientRecord = await Patient.findOne({ userId: req.sender.id });
                if (patientRecord) patientId = patientRecord._id;
            }

            // Find all appointments for this patient
            const appointments = await Appointment.find({ patientId: patientId });
            const appointmentIds = appointments.map(a => a._id);

            prescriptions = await Prescription.find({ appointmentId: { $in: appointmentIds } })
                .populate({
                    path: 'prescribedMed.medicineId',
                })
                .populate({
                    path: 'appointmentId',
                    populate: [
                        {
                            path: 'patientId',
                            populate: { path: 'userId' },
                        },
                        {
                            path: 'doctorId',
                            populate: { path: 'userId' }
                        }
                    ]
                });
        } else if (userType === 'Doctor') {
            let doctorId = req.sender.doctorId || req.body.doctorId;
            if (!doctorId) {
                const doctorRecord = await Doctor.findOne({ userId: req.sender.id });
                if (doctorRecord) doctorId = doctorRecord._id;
            }

            let appointmentFilter = {};
            if (doctorId) appointmentFilter.doctorId = doctorId;
            if (req.body.patientId) appointmentFilter.patientId = req.body.patientId;

            const appointments = await Appointment.find(appointmentFilter);
            const appointmentIds = appointments.map(a => a._id);

            prescriptions = await Prescription.find({ appointmentId: { $in: appointmentIds } })
                .populate({
                    path: 'prescribedMed.medicineId',
                })
                .populate({
                    path: 'appointmentId',
                    populate: [
                        {
                            path: 'patientId',
                            populate: { path: 'userId' }
                        },
                        {
                            path: 'doctorId',
                            populate: { path: 'userId' }
                        }
                    ]
                });
        } else {
            // Admin user
            let appointmentFilter = {};
            if (req.body.patientId) appointmentFilter.patientId = req.body.patientId;
            if (req.body.doctorId) appointmentFilter.doctorId = req.body.doctorId;

            let prescriptionFilter = {};
            if (Object.keys(appointmentFilter).length > 0) {
                const appointments = await Appointment.find(appointmentFilter);
                const appointmentIds = appointments.map(a => a._id);
                prescriptionFilter.appointmentId = { $in: appointmentIds };
            }

            prescriptions = await Prescription.find(prescriptionFilter)
                .populate({
                    path: 'prescribedMed.medicineId',
                })
                .populate({
                    path: 'appointmentId',
                    populate: [
                        {
                            path: 'patientId',
                            populate: { path: 'userId' }
                        },
                        {
                            path: 'doctorId',
                            populate: { path: 'userId' }
                        }
                    ]
                });
        }

        // Filter out any orphaned prescriptions where appointmentId couldn't be loaded
        const validPrescriptions = prescriptions.filter(p => p.appointmentId != null);

        res.json({ message: "success", prescriptions: validPrescriptions });
    } catch (error) {
        console.error("Error in getPrescriptions:", error);
        res.status(500).json({ message: error.message });
    }
};

const savePrescription = async (req, res) => {
    try {
        let prescriptionData = req.body;
        const createdPrescription = await Prescription.create(prescriptionData);

        if (prescriptionData.appointmentId) {
            await Appointment.findByIdAndUpdate(prescriptionData.appointmentId, { completed: true });
        }

        res.status(201).json({ message: 'success', prescription: createdPrescription });
    } catch (error) {
        console.error("Error in savePrescription:", error);
        res.status(400).json({ message: 'error', errors: [error.message] });
    }
};

module.exports = {
    getPrescriptions,
    savePrescription
};