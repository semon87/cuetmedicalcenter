import Patient from '../models/patient.model.js';
import Doctor from '../models/doctor.model.js';
import Bed from '../models/bed.model.js';
import Medicine from '../models/medicine.model.js'; // consistent with patient.controller usage

export const getPublicStats = async (req, res, next) => {
    try {
        const patientCount = await Patient.countDocuments();
        const doctorCount = await Doctor.countDocuments();
        const bedCount = await Bed.countDocuments();
        const medicineCount = await Medicine.countDocuments(); 

        res.status(200).json({
            success: true,
            stats: {
                patients: patientCount,
                doctors: doctorCount,
                beds: bedCount,
                medicines: medicineCount
            }
        });
    } catch (error) {
        next(error);
    }
};
