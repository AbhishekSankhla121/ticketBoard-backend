import mongoose from "mongoose"

export const connectDatabase=async(MongoDbUri)=>{
    try {
        const {connection} = await mongoose.connect(MongoDbUri)
        console.log("mongoDB connection is establish successfully with host:",connection.host)
    } catch (error) {
        console.log("error in mongodb connection:",error)
    }
}