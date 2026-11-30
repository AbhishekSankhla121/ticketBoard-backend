import { catchAsyncError } from "../middleware/catchAsyncError.js"
import { Ticket } from "../model/ticket.js"
import {ErrorHandler} from "../utils/errorHandler.js"

export const createTicket =catchAsyncError(async(req,res,next)=>{
    const {title,description,priority,status} = req.body
    if(!title || !description) return next(new ErrorHandler("title and description are required",400))
    const ticket = await Ticket.create({
        title,
        description,
        priority,
        status
    })
    res.status(200).json({
        success: true,
        message:"ticket create sucessfully!",
        data: ticket
    })
})

export const getTicket =catchAsyncError(async(req,res,next)=>{

        const {status,priority,search,page = 1,limit = 10} = req.query;
        const validStatuses = ["Open", "In-Progress", "Resolved"];
        const validPriorities = ["Low", "Medium", "High"];

        if (status && !validStatuses.includes(status)) {
            return next(new ErrorHandler("Invalid status filter"),400);
        }

        if (priority && !validPriorities.includes(priority)) {
            return next(new ErrorHandler("Invalid priority filter",400));
        }


        const currentPage = Number(page);
        const pageSize = Number(limit);

        if (
            !Number.isInteger(currentPage) ||
            !Number.isInteger(pageSize) ||
            currentPage < 1 ||
            pageSize < 1 ||
            pageSize > 100
        ) {
            return next(new ErrorHandler("Invalid pagination parameters",400));
        }

        const query = {};

        if (status) {
            query.status = status;
        }

        if (priority) {
            query.priority = priority;
        }

        if (search && search.trim()) {
            const escapedSearch = search.trim().replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            query.$or = [
                { title: { $regex: escapedSearch, $options: "i" } },
                { description: { $regex: escapedSearch, $options: "i" } }
            ];
        }

        const totalTickets = await Ticket.countDocuments(query);

        const tickets = await Ticket.find(query)
            .sort({ createdAt: -1 })
            .skip((currentPage - 1) * pageSize)
            .limit(pageSize);

        res.status(200).json({
            success: true,
            count: tickets.length,
            pagination: {
                currentPage,
                limit: pageSize,
                totalTickets,
                totalPages: Math.ceil(totalTickets / pageSize)
            },
            data: tickets
        });

    
})

export const updateTicket =catchAsyncError(async(req,res,next)=>{
    const id = req.params.id
        const { status, priority } = req.body;


        const allowedFields = ["status", "priority"];
        const fields = Object.keys(req.body);

        if (
            fields.length === 0 ||
            fields.some(field => !allowedFields.includes(field))
        ) {
            return  next(new ErrorHandler("Only status and priority can be updated",400))
        }

        const ticket = await Ticket.findById(id);

        if(!ticket) return next(new ErrorHandler("Ticket not found!",404))
        if (status !== undefined) {
            ticket.status = status;
        }

        if (priority !== undefined) {
            ticket.priority = priority;
        }

        await ticket.save();
    
    res.status(200).json({
        success: true,
        message:"ticket updated successfully",
        data: ticket
    })
})

export const deleteTicket =catchAsyncError(async(req,res,next)=>{
    const id = req.params.id
     const ticket = await Ticket.findByIdAndDelete(id);

    if(!ticket) return next(new ErrorHandler("Ticket not found!",404))

    res.status(200).json({
        success: true,
        message: "Ticket deleted successfully",
        data: ticket
    });
})