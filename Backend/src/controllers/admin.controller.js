import Bed from "../models/bed.model.js";
import Appointment from "../models/appointment.model.js";
import Patient from "../models/patient.model.js";
import Medicine from "../models/medicine.model.js";
import Order from "../models/order.model.js";
//beds management
export const viewBeds = async (req, res, next) => {
  try {
    const beds = await Bed.find()
      .populate("currentPatient.patientId", "firstName lastName email")
      .populate("previousPatients.patientId", "firstName lastName email");

    res.status(200).json({
      success: true,
      beds,
    });
  } catch (err) {
    next(err);
  }
};
//update
export const getBedRequests = async (req, res, next) => {
  try {
    // Find beds with requested status and populate patient info
    const requestedBeds = await Bed.find({ status: "requested" }).populate(
      "currentPatient.patientId",
      "firstName lastName email" // Changed from "name email" to "firstName lastName email"
    );

    res.status(200).json({ success: true, requestedBeds });
  } catch (err) {
    next(err);
  }
};

export const allocateBed = async (req, res, next) => {
  try {
    const { patientId, bedNumber } = req.body;

    // Validate required fields
    if (!patientId || !bedNumber) {
      return res
        .status(400)
        .json({ message: "Patient ID and Bed Number are required" });
    }

    // Find the bed using bedNumber
    const bed = await Bed.findOne({ bedNumber });
    if (!bed) {
      return res.status(404).json({ message: "Bed not found" });
    }

    // Only allow allocation if status is 'requested'
    if (bed.status !== "requested") {
      return res
        .status(400)
        .json({ message: "Bed must be in 'requested' state to allocate" });
    }

    // Assign patient and update status to 'occupied'
    bed.currentPatient = {
      patientId,
      assignedAt: new Date(),
    };
    bed.status = "occupied";

    await bed.save();

    res.status(200).json({
      success: true,
      message: "Bed allocated successfully",
      bed,
    });
  } catch (err) {
    next(err);
  }
};

export const dischargeBed = async (req, res, next) => {
  try {
    const { bedNumber } = req.body;
    if (!bedNumber) {
      return res.status(400).json({ message: "Bed Number is required" });
    }

    const bed = await Bed.findOne({ bedNumber });
    if (!bed) {
      return res.status(404).json({ message: "Bed not found" });
    }

    if (bed.status !== "occupied") {
      return res.status(400).json({ message: "Bed is not currently occupied" });
    }

    // Move the current patient to previousPatients *only if currentPatient exists*
    if (bed.currentPatient && bed.currentPatient.patientId) {
      bed.previousPatients.push({
        patientId: bed.currentPatient.patientId,
        assignedAt: bed.currentPatient.assignedAt,
        dischargedAt: new Date(),
        notes: bed.currentPatient.notes,
      });
    }

    // Proper way to clear
    bed.currentPatient = null;
    bed.status = "available";

    await bed.save();

    res.status(200).json({
      success: true,
      message: "Bed discharged successfully",
      bed,
    });
  } catch (err) {
    next(err);
  }
};

//medicine management
export const getAllMedicines = async (req, res, next) => {
  try {
    const medicines = await Medicine.find();
    res.status(200).json({
      success: true,
      medicines,
    });
  } catch (err) {
    next(err);
  }
};

export const addMedicine = async (req, res, next) => {
  try {
    const { name, description, expiryDate, quantity, unitPrice } = req.body;

    const newMedicine = new Medicine({
      name,
      description,
      expiryDate,
      quantity,
      unitPrice,
    });

    await newMedicine.save();

    res.status(201).json({
      success: true,
      message: "Medicine added successfully",
      medicine: newMedicine,
    });
  } catch (err) {
    next(err);
  }
};

export const updateMedicine = async (req, res, next) => {
  try {
    const { medicineId } = req.params;
    const { name, expiryDate, quantity, unitPrice } = req.body;

    const medicine = await Medicine.findById(medicineId);
    if (!medicine) {
      const error = new Error("Medicine not found");
      error.statusCode = 404;
      return next(error);
    }

    medicine.name = name || medicine.name;

    medicine.expiryDate = expiryDate || medicine.expiryDate;
    medicine.quantity = quantity || medicine.quantity;
    medicine.unitPrice = unitPrice || medicine.unitPrice;

    await medicine.save();

    res.status(200).json({
      success: true,
      message: "Medicine updated successfully",
      medicine,
    });
  } catch (err) {
    next(err);
  }
};

// Update getOrders to populate with correct fields
export const getOrders = async (req, res, next) => {
  try {
    const { status } = req.query;
    let query = {};
    if (status) {
      const statuses = status.split(",").map((s) => s.trim());
      query.status = { $in: statuses };
    }

    const orders = await Order.find(query)
      .populate("patientId", "firstName lastName email")
      .sort({ orderDate: -1 });

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (err) {
    next(err);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId).populate(
      "patientId",
      "firstName lastName email"
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (err) {
    next(err);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body; // Should be "completed" or "cancelled"

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (status === "completed") {
      // Check if enough stock exists for every medicine before proceeding
      for (const item of order.items) {
        const med = await Medicine.findOne({ name: item.medicineName });
        if (!med) {
          return res.status(404).json({
            success: false,
            message: `Medicine ${item.medicineName} not found`,
          });
        }
        if (med.quantity < item.quantity) {
          return res.status(400).json({
            success: false,
            message: `Insufficient stock for ${item.medicineName}`,
          });
        }
      }

      // All quantities OK, now decrement stock
      for (const item of order.items) {
        await Medicine.updateOne(
          { name: item.medicineName },
          { $inc: { quantity: -item.quantity } }
        );
      }
      order.status = "completed";
      await order.save();

      return res.status(200).json({
        success: true,
        message: "Order marked as completed. Medicine stock updated.",
        order,
      });
    } else if (status === "cancelled") {
      order.status = "cancelled";
      await order.save();
      return res.status(200).json({
        success: true,
        message: "Order marked as cancelled.",
        order,
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "Invalid status value.",
      });
    }
  } catch (err) {
    next(err);
  }
};

// Admin denies a bed request (rejects)
export const denyBedRequest = async (req, res, next) => {
  try {
    const { bedNumber } = req.body; // you can use params or body, as you prefer
    // console.log(bedNumber);
    if (!bedNumber) {
      return res.status(400).json({ message: "Bed Number is required" });
    }

    const bed = await Bed.findOne({ bedNumber });
    if (!bed) {
      return res.status(404).json({ message: "Bed not found" });
    }

    if (bed.status !== "requested") {
      return res
        .status(400)
        .json({ message: "No pending request for this bed to deny" });
    }

    // Clear currentPatient and reset status
    bed.currentPatient = null;
    bed.status = "available";
    await bed.save();

    res.status(200).json({
      success: true,
      message: "Bed request denied and bed is now available",
      bed,
    });
  } catch (err) {
    next(err);
  }
};
