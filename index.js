import express from "express";
import {config} from "dotenv"
import { connectDatabase } from "./config/connectDatabase.js";
import ticketRouter from "./routes/ticketRoute.js"
import { errorMiddleware } from "./middleware/error.js";
import cors from "cors"

config({path:".env"})


const PORT = process.env.PORT || 5000
const databaseUrl = process.env.MONGO_DB_URL || "mongodb://127.0.0.1:27017/ticket"
const frontendUrl = process.env.FRONTEND_URL  || "http://localhost:3000"
const corsOptions = {
  origin: [frontendUrl], 
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],   
};

const app = express()
connectDatabase(databaseUrl)

app.use(express.json())
app.use(express.urlencoded({
    extended: true
}))
app.use(cors(corsOptions))
app.use("/api",ticketRouter)

app.listen(PORT,()=>{
    console.log(`Listen port at ${PORT}\nBackend running: http://localhost:${PORT}`)
})

app.use(errorMiddleware)