import express from "express";
import {
  getBedRequests,
  viewBeds,
  allocateBed,
  dischargeBed,
  getAllMedicines,
  addMedicine,
  updateMedicine,
  getOrders,
  getOrderById,
  updateOrderStatus,
  denyBedRequest,
} from "../controllers/admin.controller.js";
const router = express.Router();

router.get("/beds", viewBeds);
router.get("/beds/request", getBedRequests);
router.post("/beds/allocate", allocateBed);
router.put("/beds/discharge", dischargeBed);
router.put("/beds/deny", denyBedRequest);

router.get("/medicine", getAllMedicines);
router.post("/medicine", addMedicine);
router.put("/medicine/:medicineId", updateMedicine);

router.get("/orders", getOrders);
router.get("/orders/:orderId", getOrderById);
router.put("/orders/:orderId", updateOrderStatus);

export default router;
