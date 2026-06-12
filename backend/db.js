import mongoose from "mongoose"

export const mongo = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`Mongoose Database ${conn.connection.host}`)
    }
    catch (error) {
        console.log(error)
    }
}