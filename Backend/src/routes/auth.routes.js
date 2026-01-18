import express from 'express';
import {doctorLoginHandler, doctorSignupHandler} from '../controllers/auth.doctor.controller.js';
import {patientSignupHandler, patientLoginHandler} from '../controllers/auth.patient.controller.js';
import upload from '../config/uploadPhoto.utils.js';
const router = express.Router();

//doctor routes
router.post('/signup/doctor',upload.single('photo'),doctorSignupHandler);
router.post('/signin/doctor',doctorLoginHandler);

//patient routes
router.post('/signup/patient', patientSignupHandler);
router.post('/signin/patient', patientLoginHandler);

export default router;
