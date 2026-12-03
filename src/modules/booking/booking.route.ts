import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware.js";
import { bookingController } from "./booking.controller.js";

const route = Router();

route.post("/", authenticate, bookingController.createBooking);
route.get("/", authenticate, bookingController.getUserBookings);
route.patch("/:id/cancel", authenticate, bookingController.cancelBooking);

export const bookingRoute = route;
