const Appointment = require("../models/appointment.js");
const Doctor = require("../models/doctor.js");
const Patient = require("../models/patient.js");
const mongoose = require("mongoose");

const normalizeDate = (appDate) => {
    if (!appDate) return null;
    if (typeof appDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(appDate.trim())) {
        return appDate.trim();
    }
    const d = new Date(appDate);
    if (isNaN(d.getTime())) return null;
    return d.toISOString().slice(0, 10);
};

const getDepartments = async (req, res) => {
    try {
        let departmentList = await Doctor.distinct("department");
        departmentList = departmentList.filter(d => d && d.trim() !== "");
        if (departmentList.length === 0) {
            departmentList = ["Cardiology", "Neurology", "General Medicine", "Pediatrics", "Orthopedics", "Dermatology"];
        }
        res.json({ message: "success", 'departments': departmentList });
    }
    catch (error) {
        res.status(500).json({ errors: [error.message] });
    }
}

const getAppointments = async (req, res) => {
    try {
        let isTimeSlotAvailable = req.body.isTimeSlotAvailable;
        let appointmentDate = normalizeDate(req.body.appDate);
        let docID = req.body.doctorID;
        let appointments = [];
        if (isTimeSlotAvailable) {
            const targetDocId = docID || (req.sender && req.sender.userType === "Doctor" ? req.sender.doctorId : null);
            if (targetDocId && appointmentDate) {
                const existingCount = await Appointment.countDocuments({
                    'appointmentDate': appointmentDate,
                    'doctorId': mongoose.Types.ObjectId(targetDocId)
                });
                if (existingCount === 0) {
                    const defaultSlots = [
                        "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
                        "11:00 AM", "11:30 AM", "12:00 PM",
                        "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
                        "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"
                    ];
                    const slotsToCreate = defaultSlots.map(slot => ({
                        appointmentDate: appointmentDate,
                        appointmentTime: slot,
                        doctorId: mongoose.Types.ObjectId(targetDocId),
                        isTimeSlotAvailable: true,
                        completed: false
                    }));
                    await Appointment.insertMany(slotsToCreate);
                }
            }

            if (docID) {
                appointments = await Appointment.find({
                    'isTimeSlotAvailable': isTimeSlotAvailable,
                    'appointmentDate': appointmentDate,
                    'doctorId': mongoose.Types.ObjectId(docID)
                });
            }
            else if (req.sender.userType == "Doctor") {
                appointments = await Appointment.find({
                    'isTimeSlotAvailable': isTimeSlotAvailable,
                    'appointmentDate': appointmentDate,
                    'doctorId': req.sender.doctorId
                }).populate({
                    path: 'doctorId',
                    populate: {
                        path: 'userId'
                    }
                })
                    .populate({
                        path: 'patientId',
                        populate: {
                            path: 'userId'
                        }
                    });
            }
        } else if (isTimeSlotAvailable == false) {
            // console.log("here 2")
            if (req.sender.userType == "Admin") {
                let query = {
                    'isTimeSlotAvailable': false,
                    'appointmentDate': appointmentDate,
                    "completed": false
                }
                if (docID) {
                    query.doctorId = mongoose.Types.ObjectId(docID)
                }
                // appointments = await Appointment.find(query).lean();
                appointments = await Appointment.find(query)
                    .populate({
                        path: 'doctorId',
                        populate: {
                            path: 'userId'
                        }
                    })
                    .populate({
                        path: 'patientId',
                        populate: {
                            path: 'userId'
                        }
                    });
            }
            else if (req.sender.userType == "Patient") {
                console.log("patientId" , req.sender.patientId);
                let query = {
                    'isTimeSlotAvailable': false,
                    'completed': false,
                    'patientId': req.sender.patientId
                }
                if (docID){
                    query.doctorId = mongoose.Types.ObjectId(docID)
                }
                if (appointmentDate) {
                    query.appointmentDate = appointmentDate
                }
                appointments = await Appointment.find(query).populate({
                    path: 'doctorId',
                    populate: {
                        path: 'userId'
                    }
                })
                    .populate({
                        path: 'patientId',
                        populate: {
                            path: 'userId'
                        }
                    });
            }
            else if (req.sender.userType == "Doctor") {
                appointments = await Appointment.find({
                    'isTimeSlotAvailable': false,
                    'completed': false,
                    'appointmentDate': appointmentDate,
                    'doctorId': req.sender.doctorId
                }).populate({
                    path: 'doctorId',
                    populate: {
                        path: 'userId'
                    }
                })
                    .populate({
                        path: 'patientId',
                        populate: {
                            path: 'userId'
                        }
                    });
            }
            // console.log(appointments)
        }
        // console.log("appointmentDate",appointmentDate);
        // console.log("docID",docID);
        // console.log("isTimeSlotAvailable",isTimeSlotAvailable);
        // console.log("appointments",appointments);
        res.json({ message: "success", 'appointments': appointments });
    } catch (error) {
        res.status(500).json({ errors: [error.message] });
    }
}

const createAppointmentSlot = async (req, res) => {
    try {
        let appDate = normalizeDate(req.body.appDate);
        let timeSlots = req.body.timeSlots;
        let docID = req.body.doctorID;
        // console.log(slot)
        for (slot of timeSlots) {
            let app = await Appointment.find({
                'appointmentDate': appDate,
                'appointmentTime': slot,
                'doctorId': docID
            });
            if (!(app.length > 0)) {
                let appointment = await Appointment.create({
                    'appointmentDate': appDate,
                    'appointmentTime': slot,
                    'doctorId': docID
                });
            }
        }
        // console.log(appDate)
        res.json({ message: "success" });


    } catch (error) {
        res.status(404).json({ errors: [error.message] });
    }
}

const bookAppointment = async (req, res) => {
    try {
        let patientId = req.body.patientId;
        if (!patientId && req.sender && req.sender.userType === "Patient") {
            patientId = req.sender.patientId;
        }
        if (!patientId) {
            return res.status(400).json({ errors: ["Patient ID is required to book an appointment."] });
        }
        let appointmentDate = normalizeDate(req.body.appDate);
        let appointment = await Appointment.findOneAndUpdate({
            'isTimeSlotAvailable': true,
            'appointmentDate': appointmentDate,
            'appointmentTime': req.body.appTime,
            'doctorId': mongoose.Types.ObjectId(req.body.doctorId)
        }, {
            'isTimeSlotAvailable': false,
            'patientId': mongoose.Types.ObjectId(patientId)
        });
        // console.log("appointment",appointment);
        if (appointment) {
            res.json({ message: "success" });
        }
        else {
            res.status(404).json({ errors: ["Could not book appointment. Please Try again."] });
        }
    } catch (error) {
        res.status(404).json({ errors: [error.message] });
    }
}

const deleteAppointment = async (req, res) => {
    // console.log("delete appointment")
    try {
        let appointment = await Appointment.findByIdAndDelete(req.body.appointmentId);
        if (appointment) {
            res.json({ message: "success" });
        }
        else {
            res.status(404).json({ errors: ["Could not delete appointment"] });
        }
    } catch (error) {
        res.status(404).json({ errors: [error.message] });
    }
}
const getAppointmentById = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id).lean();
        appointment.doctorDetails = await Doctor.findById(appointment.doctorId);
        appointment.patientDetails = await Patient.findById(appointment.patientId);
        res.json({ message: "success", "appointment": appointment });
    } catch (error) {
        res.status(404).json({ errors: [error.message] });
    }
}

const updateAppointmentById = async (req, res) => {
    try {
        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            {
                'isTimeSlotAvailable': false,
                'appointmentDate': req.body.appDate,
                'appointmentTime': req.body.appTime,
                'doctorId': mongoose.Types.ObjectId(req.body.doctorId),
                'patientId': mongoose.Types.ObjectId(req.body.patientId)
            });
        if (appointment) {
            const openSlot = await Appointment.findOneAndDelete({
                'isTimeSlotAvailable': true,
                'appointmentDate': req.body.appDate,
                'appointmentTime': req.body.appTime,
            })
            res.json({ message: "success" });
        }

    } catch (error) {
        res.status(404).json({ errors: [error.message] });
    }
}


module.exports = {
    getDepartments,
    getAppointments,
    getAppointmentById,
    createAppointmentSlot,
    bookAppointment,
    deleteAppointment,
    updateAppointmentById
}