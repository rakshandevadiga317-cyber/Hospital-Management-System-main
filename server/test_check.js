const mongoose = require('./node_modules/mongoose');
require('./node_modules/dotenv').config();
const User = require('./models/user');
const Patient = require('./models/patient');
const Appointment = require('./models/appointment');
const Prescription = require('./models/prescription');
const Medicine = require('./models/medicine');
const Doctor = require('./models/doctor');

async function check() {
  await mongoose.connect(process.env.MONGODB_URL || 'mongodb://127.0.0.1:27017/hospital_management');
  const users = await User.find({ role: 'Patient' }).lean();
  console.log('--- PATIENT USERS ---');
  for (let u of users) {
    const pat = await Patient.findOne({ userId: u._id }).lean();
    const appts = pat ? await Appointment.find({ patientId: pat._id }).lean() : [];
    const apptIds = appts.map(a => a._id);
    const prescs = await Prescription.find({ appointmentId: { $in: apptIds } }).lean();
    console.log(JSON.stringify({
      email: u.email,
      name: u.name,
      userId: u._id.toString(),
      patientId: pat ? pat._id.toString() : null,
      appointmentCount: appts.length,
      prescriptionCount: prescs.length
    }, null, 2));
  }

  console.log('\n--- ALL PRESCRIPTIONS ---');
  const allPrescriptions = await Prescription.find({}).lean();
  for (let p of allPrescriptions) {
    const appt = await Appointment.findById(p.appointmentId).lean();
    let patEmail = 'No user email';
    if (appt) {
      const pat = await Patient.findById(appt.patientId).populate('userId').lean();
      if (pat && pat.userId) patEmail = pat.userId.email;
    }
    console.log(JSON.stringify({
      prescriptionId: p._id.toString(),
      appointmentId: p.appointmentId ? p.appointmentId.toString() : null,
      patientEmail: patEmail,
      medicineCount: p.medicines ? p.medicines.length : 0
    }, null, 2));
  }

  process.exit(0);
}
check().catch(err => {
  console.error(err);
  process.exit(1);
});
