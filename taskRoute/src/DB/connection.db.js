import mongoose from "mongoose";

const checkConnection = async () => {
    try {
        const uri = process.env.DB_URI
        const result = await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 30000
        })

        console.log( result.models);
        console.log("Success Connection");
    } catch (error) {
       console.log("fail to connect", error) 
    }
}

export default checkConnection