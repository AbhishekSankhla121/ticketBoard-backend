import express from "express";
import { createTicket, deleteTicket, getTicket, updateTicket } from "../controller/ticketController.js";
const router = express.Router()

router.route("/tickets").get(getTicket).post(createTicket)
router.route("/tickets/:id").patch(updateTicket).delete(deleteTicket)

export default router