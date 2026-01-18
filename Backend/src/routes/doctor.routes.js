import express from 'express';
import { authDoctor } from '../middlewares/authDoctor.middleware.js';
import { getDoctorProfile, updateDoctorProfile,getDoctorAppointments,getPendingAppointments,getAppointmentById,addPrescription, getAllPatients, getPatientDetails } from '../controllers/doctor.controller.js';
const router = express.Router();

router.get('/profile',authDoctor,getDoctorProfile);
router.put('/profile',authDoctor,updateDoctorProfile);

router.get('/appointments', authDoctor, getDoctorAppointments);
router.get('/appointments/pending', authDoctor, getPendingAppointments);
router.get('/appointments/:appointmentId', authDoctor, getAppointmentById);
router.put('/appointments/:appointmentId/prescribe', authDoctor, addPrescription);

router.get('/patients', authDoctor, getAllPatients);
router.get('/patients/:patientId', authDoctor, getPatientDetails);


export default router;