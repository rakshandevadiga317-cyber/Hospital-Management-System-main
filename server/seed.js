const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

const User = require("./models/user.js");
const Doctor = require("./models/doctor.js");
const Patient = require("./models/patient.js");
const Medicine = require("./models/medicine.js");
const Appointment = require("./models/appointment.js");

async function seed() {
    try {
        const mongoUri = process.env.MONGOCONNECTION || "mongodb://127.0.0.1:27017/hospital_management";
        await mongoose.connect(mongoUri);
        console.log("Connected to MongoDB for seeding...");

        // 1. Ensure default Admin user
        let adminUser = await User.findOne({ email: "admin@greenhills.com" });
        if (!adminUser) {
            const hashedPassword = await bcrypt.hash("Admin@123", 10);
            adminUser = await User.create({
                email: "admin@greenhills.com",
                username: "admin",
                password: hashedPassword,
                firstName: "Admin",
                lastName: "Hospital",
                userType: "Admin",
                activated: true
            });
            console.log("Created Default Admin user: admin@greenhills.com / Admin@123");
        } else {
            console.log("Admin user already exists.");
        }

        // 2. Ensure existing doctors have departments and phones
        const doctors = await Doctor.find().populate("userId");
        const defaultDepts = ["General Medicine", "Cardiology", "Neurology", "Pediatrics", "Orthopedics"];
        for (let i = 0; i < doctors.length; i++) {
            const doc = doctors[i];
            let needsUpdate = false;
            if (!doc.department) {
                doc.department = defaultDepts[i % defaultDepts.length];
                needsUpdate = true;
            }
            if (!doc.phone) {
                doc.phone = `+1 (555) 234-${1000 + i}`;
                needsUpdate = true;
            }
            if (needsUpdate) {
                await doc.save();
                console.log(`Updated Doctor ${doc.userId?.firstName || i}: department=${doc.department}`);
            }
        }

        // 3. Ensure Medicines exist
        const medCount = await Medicine.countDocuments();
        if (medCount === 0) {
            const sampleMedicines = [
                { name: "Amoxicillin 500mg", company: "Pfizer", price: 25, description: "Broad-spectrum penicillin antibiotic" },
                { name: "Paracetamol 650mg", company: "GlaxoSmithKline", price: 10, description: "Pain reliever and fever reducer" },
                { name: "Ibuprofen 400mg", company: "Johnson & Johnson", price: 15, description: "Nonsteroidal anti-inflammatory drug (NSAID)" },
                { name: "Metformin 500mg", company: "Novartis", price: 20, description: "Oral diabetes medicine that helps control blood sugar" },
                { name: "Atorvastatin 20mg", company: "Pfizer", price: 35, description: "Statin medication used to prevent cardiovascular disease" },
                { name: "Omeprazole 20mg", company: "AstraZeneca", price: 18, description: "Proton-pump inhibitor for acid reflux and heartburn" },
                { name: "Azithromycin 250mg", company: "Sanofi", price: 30, description: "Antibiotic for bacterial infections" },
                { name: "Cetirizine 10mg", company: "Bayer", price: 12, description: "Antihistamine for allergy relief" },
                { name: "Lisinopril 10mg", company: "Merck", price: 22, description: "ACE inhibitor used to treat high blood pressure" },
                { name: "Metoprolol 50mg", company: "Novartis", price: 28, description: "Beta-blocker for chest pain and hypertension" }
            ];
            await Medicine.insertMany(sampleMedicines);
            console.log(`Seeded ${sampleMedicines.length} initial medicines.`);
        } else {
            console.log(`Medicines already exist (Count: ${medCount}).`);
        }

        // 4. Ensure sample appointment slots exist for upcoming days for all doctors
        const timeSlots = [
            "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
            "11:00 AM", "11:30 AM", "12:00 PM",
            "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
            "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"
        ];
        const today = new Date();
        let totalSlotsCreated = 0;

        for (const doc of doctors) {
            for (let dayOffset = 0; dayOffset <= 14; dayOffset++) {
                const targetDate = new Date(today);
                targetDate.setDate(today.getDate() + dayOffset);
                const dateString = targetDate.toISOString().slice(0, 10);

                const existingCount = await Appointment.countDocuments({
                    appointmentDate: dateString,
                    doctorId: doc._id
                });

                if (existingCount === 0) {
                    const toInsert = timeSlots.map(slot => ({
                        appointmentDate: dateString,
                        appointmentTime: slot,
                        doctorId: doc._id,
                        isTimeSlotAvailable: true,
                        completed: false
                    }));
                    await Appointment.insertMany(toInsert);
                    totalSlotsCreated += toInsert.length;
                }
            }
        }
        console.log(`Ensured upcoming appointment slots (Created ${totalSlotsCreated} new slots across ${doctors.length} doctors).`);

        console.log("Seeding completed successfully!");
        process.exit(0);
    } catch (err) {
        console.error("Seeding error:", err);
        process.exit(1);
    }
}

seed();
