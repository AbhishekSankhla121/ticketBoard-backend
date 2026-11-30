import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
    title:{
        type:String,
        required: [true,"Ticket title must be required"],
        trim: true,
        minlength:[3,"ticket title must be atleast 3 characters"],
        maxlength:[100,"title cannot exceed 100 characters"]
    },
    description:{
        type: String,
        required: [true,"ticket description must be required"],
        trim: true,
        minlength:[3,"description must be atleast 3 Characters"]
    },
    priority:{
        type: String,
        enum: ["Low","Medium","High"],
        default: "Low"
    },
    status:{
        type: String,
        enum: ["Open","In-Progress","Resolved"],
        default: "Open"
    }
},{timestamps:true})


export const Ticket = mongoose.model("Ticket",ticketSchema)
